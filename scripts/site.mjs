// Gradatim's site on GitHub Pages: a home page, the install guide, the worked example and a page for each skill's
// guide. It renders their Markdown into static pages in the site's own dark look, each with a head of its own, and
// writes beside them a sitemap, an llms.txt, a Markdown copy of each page, the fonts with their licences and
// IndexNow's key file. It needs no package: the site's stylesheet goes into each page whole, and its fonts are
// served from the site, so a page loads nothing from another host and runs no script. The home page is a landing
// page: a first screen down to its first h2, then each h2 a section, with the cycle drawn from its numbered list
// inside the loops that site.json names. A guide's page opens with a head: its place in the cycle, its title and
// description from site.json, and the facts of its generated block; then its text, with a list of its sections, and
// the pages before and after it. A link between pages is root-relative, so the 404 page works at any depth; a link
// to a file outside the pages goes to the file on GitHub at the commit the site is built from; a link into docs/
// outside the guides, a broken link and a broken anchor stop the build. What the renderer doesn't take, such as raw
// HTML or an image, stops it too, with its file and line, so a guide that adds one fails the check before a release.
// site/site.json holds the address, the pages with their titles and descriptions, the sections that group them, the
// cycle's loops and the fonts; package.json gives the name, the version, the author and the licence.
// scripts/check.mjs runs its rules, siteProblems, with no network and no git: among them, the stylesheet's colours
// only through variables it declares, and each text colour's contrast on each ground, read from their names.
//
// Usage, from anywhere in the repository:
//   npm run site                     builds the site into a new folder under the OS temp folder, and prints it
//   npm run site -- --out <folder>   builds it into that folder, which must be new or empty
//   npm run site -- --serve          builds it and serves it on a free port of localhost, until stopped
//   npm run site -- --url <base>     refuses a base other than the address in site/site.json
//   npm run site -- --ping           tells IndexNow every address of the site; a failure only warns, and exits 0
// Links to GitHub name the commit in GITHUB_SHA, as a workflow sets it, or master. Exit code 1 when the build finds
// a problem, a base differs, or the folder isn't empty.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, extname, isAbsolute, join, posix, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { cellsOf, linkTarget, slugify, targetFault } from '../skills/method/scripts/check-docs.mjs';
import { rawColourIn, readHtml } from '../skills/method/scripts/check-artifact.mjs';
import { GUIDE_START } from './guides.mjs';

const here = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const CONFIG = 'site/site.json';
export const SITE_CSS = 'site/site.css';
export const GUIDES = 'docs/guides';
export const INDEXNOW = 'https://api.indexnow.org/indexnow';
export const DESCRIPTION_CHARS = 160;
export const FONT_KB = 60;
const MANIFESTS = ['package.json', 'plugin.json', '.claude-plugin/plugin.json', '.antigravity-plugin/plugin.json'];

const escapeText = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const shownPath = (root, file) => relative(root, file).split(sep).join('/');

// ---- The renderer -----------------------------------------------------------------------------

// The Markdown that the guides and the site's own pages use: ATX headings, paragraphs, blockquotes, lists of bullets
// or numbers with one level of nesting, GFM tables, fences, rules, comments, which it drops, and inline code, bold,
// emphasis, links and backslash escapes. Each heading's id is GitHub's, numbered as the check of links numbers it.
// What GitHub would render and this doesn't take is a problem with its line, never a silent difference.
const HELD = /(\d+)/g;
const PUNCTUATION = /[!-/:-@[-`{-~]/;
const IMAGE = /!\[(?:[^[\]\\]|\\.)*\]\([^)\n]*\)/g;
const LINK = /\[((?:[^[\]\\]|\\.)*)\]\(\s*(<[^>\n]*>|[^\s)]*)(?:\s+("[^"\n]*"|'[^'\n]*'))?\s*\)/g;
const AUTOLINK = /<(?:[a-z][a-z0-9+.-]{1,31}:[^\s<>]*|[^\s<>@]+@[^\s<>]+)>/gi;
const BARE_URL = /\b(?:https?:\/\/|www\.)[^\s<>]+/gi;
const RAW_HTML = /<[A-Za-z!?/]/g;
const ENTITY = /&(?:#\d{1,7}|#[xX][0-9a-fA-F]{1,6}|[A-Za-z][A-Za-z0-9]{1,31});/g;
const STRUCK = /~~|~[^~\s][^~\n]*~/g;
const REFERENCE = /\]\[[^\]\n]*\]/g;

function emphasis(text) {
  return text
    .replace(/\*\*(?=\S)([\s\S]*?\S)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^\p{L}\p{N}_])__(?=\S)([\s\S]*?\S)__(?![\p{L}\p{N}_])/gu, '$1<strong>$2</strong>')
    .replace(/\*(?=[^\s*])([\s\S]*?[^\s*])\*/g, '<em>$1</em>')
    .replace(/(^|[^\p{L}\p{N}_])_(?=[^\s_])([\s\S]*?[^\s_])_(?![\p{L}\p{N}_])/gu, '$1<em>$2</em>');
}

// One block's inline text, as HTML. The block's first line is `line`; a problem names the line it is on.
function inline(source, ctx, line) {
  const held = [];
  const hold = (html) => `${held.push(html) - 1}`;
  // Code spans and backslash escapes first, so that nothing inside them is read as a mark.
  let text = '';
  for (let i = 0; i < source.length; ) {
    const c = source[i];
    if (c === '\\' && PUNCTUATION.test(source[i + 1] ?? '')) {
      text += hold(escapeText(source[i + 1]));
      i += 2;
      continue;
    }
    if (c === '`') {
      const run = /^`+/.exec(source.slice(i))[0];
      let close = -1;
      for (let at = i + run.length; at < source.length; ) {
        const next = source.indexOf('`', at);
        if (next === -1) break;
        const length = /^`+/.exec(source.slice(next))[0].length;
        if (length === run.length) {
          close = next;
          break;
        }
        at = next + length;
      }
      if (close === -1) {
        text += run;
        i += run.length;
        continue;
      }
      let code = source.slice(i + run.length, close).replace(/\n/g, ' ');
      if (code.length >= 2 && code.startsWith(' ') && code.endsWith(' ') && code.trim()) code = code.slice(1, -1);
      text += hold(`<code>${escapeText(code)}</code>`);
      i = close + run.length;
      continue;
    }
    text += c;
    i++;
  }
  const lineAt = (string, index) => line + (string.slice(0, index).match(/\n/g)?.length ?? 0);
  const refusals = (string, base, findUrls) => {
    const report = (index, what) => ctx.problems.push({ line: lineAt(text, base + index), what });
    for (const m of string.matchAll(REFERENCE)) report(m.index, `a reference link, ${m[0]}: write the address in the link`);
    for (const m of string.matchAll(AUTOLINK)) report(m.index, `an autolink, ${m[0]}: write it as [text](address)`);
    const masked = string.replace(AUTOLINK, (m) => ' '.repeat(m.length));
    for (const m of masked.matchAll(RAW_HTML)) report(m.index, `raw HTML, "${masked.slice(m.index, m.index + 24).split(/\s/)[0]}": the site takes none`);
    for (const m of string.matchAll(ENTITY)) report(m.index, `an entity, ${m[0]}: write the character itself`);
    for (const m of string.matchAll(STRUCK)) report(m.index, 'struck text: the site takes none');
    if (findUrls) for (const m of masked.matchAll(BARE_URL)) report(m.index, `an autolink, ${m[0]}: write it as [text](address)`);
  };
  text = text.replace(IMAGE, (whole, offset) => {
    ctx.problems.push({ line: lineAt(text, offset), what: `an image, ${whole.slice(0, 40)}: the site takes none` });
    return ' '.repeat(whole.length);
  });
  const marks = (string) => emphasis(escapeText(string));
  const linked = text.replace(LINK, (whole, label, destination, title, offset) => {
    refusals(label, offset + 1, false);
    const raw = destination.replace(/^<|>$/g, '');
    const at = lineAt(text, offset);
    const resolved = raw ? ctx.resolveLink(raw, at) : { problem: 'a link with no address' };
    if (resolved.problem) {
      ctx.problems.push({ line: at, what: resolved.problem });
      return label;
    }
    ctx.links.push({ line: at, raw, ...resolved });
    const titleAttribute = title ? ` title="${escapeText(title.slice(1, -1))}"` : '';
    return hold(`<a href="${escapeText(resolved.href)}"${titleAttribute}>${marks(label)}</a>`);
  });
  refusals(linked, 0, true);
  let html = marks(linked);
  while (HELD.test(html)) html = html.replace(HELD, (_, index) => held[Number(index)]);
  return html;
}

const BLANK = /^\s*$/;
const FENCE = /^( {0,3})(`{3,}|~{3,})(.*)$/;
const HEADING = /^\s{0,3}(#{1,6})\s+(.*?)(?:\s+#+)?\s*$/; // the check of links reads headings with this pattern
const EMPTY_HEADING = /^ {0,3}#{1,6}\s*$/;
const RULE = /^ {0,3}(?:(?:\*[ \t]*){3,}|(?:-[ \t]*){3,}|(?:_[ \t]*){3,})$/;
const ITEM = /^( {0,3})([-*+]|\d{1,9}[.)])(?:( +)(.*))?$/;
const SETEXT = /^ {0,3}(?:=+|-+)[ \t]*$/;
const DEFINITION = /^ {0,3}\[[^\]]+\]:/;
const QUOTE = /^ {0,3}>/;
const HTML_BLOCK = /^ {0,3}<[A-Za-z!?/]/;
const AUTOLINK_START = /^ {0,3}<(?:[a-z][a-z0-9+.-]{1,31}:|[^\s<>@]+@)/i;
const isDelimiterRow = (line) => line.includes('-') && /^ {0,3}\|?(?:\s*:?-+:?\s*\|)*\s*:?-+:?\s*\|?\s*$/.test(line);

// Whether a line starts a block that ends a paragraph.
function startsBlock(text) {
  if (FENCE.test(text) || HEADING.test(text) || EMPTY_HEADING.test(text) || QUOTE.test(text) || RULE.test(text)) return true;
  if (HTML_BLOCK.test(text) && !AUTOLINK_START.test(text)) return true;
  const item = ITEM.exec(text);
  return Boolean(item && item[4] && (!/\d/.test(item[2]) || /^1[.)]$/.test(item[2])));
}

function heading(level, content, line, ctx) {
  const base = slugify(content);
  const n = ctx.slugs.get(base) ?? 0;
  const id = n === 0 ? base : `${base}-${n}`;
  ctx.slugs.set(base, n + 1);
  ctx.headings.push({ level, text: content, id, line });
  return `<h${level} id="${escapeText(id)}">${inline(content, ctx, line)}</h${level}>\n`;
}

// A list from rows[i], one level deep at most below the top, as HTML, and the row after it.
function list(rows, i, ctx, level) {
  const first = ITEM.exec(rows[i].text);
  const ordered = /\d/.test(first[2]);
  const marker = first[2].slice(-1);
  const start = ordered ? Number(first[2].slice(0, -1)) : null;
  const items = [];
  let loose = false;
  let j = i;
  while (j < rows.length) {
    const m = ITEM.exec(rows[j].text);
    if (!m || /\d/.test(m[2]) !== ordered || m[2].slice(-1) !== marker) break;
    const spaces = (m[3] ?? ' ').length;
    const contentIndent = m[1].length + m[2].length + (spaces > 4 ? 1 : spaces);
    const text = m[4] ?? '';
    if (/^\[[ xX]\](?:\s|$)/.test(text)) ctx.problems.push({ line: rows[j].line, what: 'a task list item: the site takes none' });
    const item = { paragraphs: [[{ text, line: rows[j].line }]], sub: '' };
    j++;
    let blank = false;
    while (j < rows.length) {
      const row = rows[j];
      if (BLANK.test(row.text)) {
        blank = true;
        j++;
        continue;
      }
      const indent = /^ */.exec(row.text)[0].length;
      if (indent >= contentIndent) {
        const inner = row.text.slice(contentIndent);
        if (ITEM.test(inner) && ITEM.exec(inner)[4] !== undefined) {
          const sub = [];
          while (j < rows.length && (BLANK.test(rows[j].text) || /^ */.exec(rows[j].text)[0].length >= contentIndent)) {
            sub.push({ text: rows[j].text.slice(Math.min(contentIndent, /^ */.exec(rows[j].text)[0].length)), line: rows[j].line });
            j++;
          }
          while (sub.length && BLANK.test(sub.at(-1).text)) sub.pop();
          if (blank) loose = true;
          if (level >= 1) {
            ctx.problems.push({ line: row.line, what: 'a list nested deeper than one level: the site takes one level' });
          } else {
            const nested = list(sub, 0, ctx, level + 1);
            item.sub = nested.html;
            if (nested.next < sub.length) ctx.problems.push({ line: sub[nested.next].line, what: 'a block inside a list item that the site does not take, after its list' });
          }
          blank = false;
          continue;
        }
        if (FENCE.test(inner) || QUOTE.test(inner) || HEADING.test(inner) || /^ {0,3}\|/.test(inner) || HTML_BLOCK.test(inner) || /^ {4}/.test(inner)) {
          ctx.problems.push({ line: row.line, what: 'a block inside a list item: the site takes text and one nested list' });
          j++;
          blank = false;
          continue;
        }
        if (blank) {
          item.paragraphs.push([{ text: inner, line: row.line }]);
          loose = true;
        } else item.paragraphs.at(-1).push({ text: inner.trimStart(), line: row.line });
        blank = false;
        j++;
        continue;
      }
      const next = ITEM.exec(row.text);
      if (next && next[4] !== undefined) {
        if (blank && /\d/.test(next[2]) === ordered && next[2].slice(-1) === marker) loose = true;
        break;
      }
      if (!blank && !startsBlock(row.text) && !item.sub) {
        item.paragraphs.at(-1).push({ text: row.text.trim(), line: row.line });
        j++;
        continue;
      }
      break;
    }
    items.push(item);
  }
  const tag = ordered ? 'ol' : 'ul';
  const startAttribute = ordered && start !== 1 ? ` start="${start}"` : '';
  const rendered = items.map((item) => {
    const before = ctx.links.length;
    const paragraphs = item.paragraphs.map((p) => inline(p.map((r) => r.text).join('\n'), ctx, p[0].line));
    const text = loose ? paragraphs.map((p) => `<p>${p}</p>`).join('') : paragraphs.join('\n');
    return { html: `${text}${item.sub ? `\n${item.sub}` : ''}`, links: ctx.links.slice(before) };
  });
  const body = rendered.map((item) => `<li>${item.html}</li>\n`).join('');
  return { html: `<${tag}${startAttribute}>\n${body}</${tag}>\n`, next: j, ordered, start, items: rendered };
}

function table(rows, i, ctx) {
  const header = cellsOf(rows[i].text);
  const aligns = cellsOf(rows[i + 1].text).map((cell) => (cell.startsWith(':') && cell.endsWith(':') ? 'c' : cell.endsWith(':') ? 'r' : cell.startsWith(':') ? 'l' : ''));
  const cell = (tag, text, index, line) =>
    `<${tag}${aligns[index] ? ` class="al-${aligns[index]}"` : ''}>${inline(text.replace(/\\\|/g, '|'), ctx, line)}</${tag}>`;
  const body = [];
  const row = (cells, tag, line) => {
    const rendered = header.map((_, index) => cell(tag, cells[index] ?? '', index, line));
    if (tag === 'td') body.push(rendered.map((html) => html.replace(/^<td[^>]*>|<\/td>$/g, '')));
    return `<tr>${rendered.join('')}</tr>\n`;
  };
  let html = '<div class="frame"><table>\n';
  if (header.some((text) => text !== '')) html += `<thead>\n${row(header, 'th', rows[i].line)}</thead>\n`;
  html += '<tbody>\n';
  let j = i + 2;
  while (j < rows.length && !BLANK.test(rows[j].text) && !(startsBlock(rows[j].text) && !/^ {0,3}\|/.test(rows[j].text))) {
    html += row(cellsOf(rows[j].text), 'td', rows[j].line);
    j++;
  }
  return { html: `${html}</tbody>\n</table></div>\n`, next: j, rows: body };
}

// The blocks of rows as HTML. A list given as `top` gets each block too: { kind, html, line, links, … }, a heading
// with its level, id and text, a fence with its language, a list with its items' HTML and links, a table with its
// body's cells.
function blocks(rows, ctx, top = null) {
  let out = '';
  let i = 0;
  let before = ctx.links.length;
  const problem = (line, what) => ctx.problems.push({ line, what });
  const emit = (kind, html, line, extra = {}) => {
    out += html;
    if (top) top.push({ kind, html, line, links: ctx.links.slice(before), ...extra });
  };
  while (i < rows.length) {
    const { text, line } = rows[i];
    before = ctx.links.length;
    if (BLANK.test(text)) {
      i++;
      continue;
    }
    const fence = FENCE.exec(text);
    if (fence && !(fence[2][0] === '`' && fence[3].includes('`'))) {
      const indent = fence[1].length;
      const info = fence[3].trim().split(/\s+/)[0];
      const body = [];
      let j = i + 1;
      for (; j < rows.length; j++) {
        const close = /^ {0,3}(`{3,}|~{3,})\s*$/.exec(rows[j].text);
        if (close && close[1][0] === fence[2][0] && close[1].length >= fence[2].length) break;
        body.push(rows[j].text.replace(new RegExp(`^ {0,${indent}}`), ''));
      }
      if (j === rows.length) problem(line, 'a fence with no end');
      emit('fence', `<pre><code${info ? ` class="language-${escapeText(info)}"` : ''}>${body.map(escapeText).join('\n')}${body.length ? '\n' : ''}</code></pre>\n`, line, { info });
      i = j + 1;
      continue;
    }
    if (/^ {0,3}<!--/.test(text)) {
      let j = i;
      while (j < rows.length && !rows[j].text.includes('-->', j === i ? text.indexOf('<!--') + 4 : 0)) j++;
      if (j === rows.length) {
        problem(line, 'a comment with no end');
        return out;
      }
      const after = rows[j].text.slice(rows[j].text.lastIndexOf('-->') + 3);
      if (after.trim()) problem(rows[j].line, 'raw HTML: text after a comment on its line');
      i = j + 1;
      continue;
    }
    const atx = HEADING.exec(text);
    if (atx) {
      const html = heading(atx[1].length, atx[2], line, ctx);
      const { level, id } = ctx.headings.at(-1);
      emit('heading', html, line, { level, id, text: atx[2] });
      i++;
      continue;
    }
    if (EMPTY_HEADING.test(text)) {
      problem(line, 'an empty heading');
      i++;
      continue;
    }
    if (/^ {4,}\S/.test(text)) {
      problem(line, 'an indented code block: write it in a fence');
      while (i < rows.length && !BLANK.test(rows[i].text)) i++;
      continue;
    }
    if (QUOTE.test(text)) {
      const inner = [];
      while (i < rows.length && QUOTE.test(rows[i].text)) {
        inner.push({ text: rows[i].text.replace(/^ {0,3}> ?/, ''), line: rows[i].line });
        i++;
      }
      if (i < rows.length && !BLANK.test(rows[i].text) && !startsBlock(rows[i].text)) problem(rows[i].line, "a quote's line with no >: start each line of a quote with >");
      emit('quote', `<blockquote>\n${blocks(inner, ctx)}</blockquote>\n`, line);
      continue;
    }
    if (RULE.test(text)) {
      emit('rule', '<hr>\n', line);
      i++;
      continue;
    }
    const item = ITEM.exec(text);
    if (item && item[4] !== undefined) {
      const { html, next, ordered, start, items } = list(rows, i, ctx, 0);
      emit('list', html, line, { ordered, start, items });
      i = next;
      continue;
    }
    if (DEFINITION.test(text)) {
      problem(line, 'a reference link: write the address in the link');
      i++;
      continue;
    }
    if (text.includes('|') && i + 1 < rows.length && isDelimiterRow(rows[i + 1].text) && cellsOf(text).length === cellsOf(rows[i + 1].text).length) {
      const { html, next, rows: cells } = table(rows, i, ctx);
      emit('table', html, line, { rows: cells });
      i = next;
      continue;
    }
    if (HTML_BLOCK.test(text) && !AUTOLINK_START.test(text)) {
      problem(line, `raw HTML, "${text.trim().split(/[\s>]/)[0]}>": the site takes none`);
      while (i < rows.length && !BLANK.test(rows[i].text)) i++;
      continue;
    }
    const paragraph = [rows[i]];
    i++;
    while (i < rows.length && !BLANK.test(rows[i].text)) {
      if (SETEXT.test(rows[i].text)) {
        problem(rows[i].line, 'a setext heading: write it with #');
        i++;
        break;
      }
      if (startsBlock(rows[i].text)) break;
      paragraph.push(rows[i]);
      i++;
    }
    emit('paragraph', `<p>${inline(paragraph.map((row) => row.text.trim()).join('\n'), ctx, paragraph[0].line)}</p>\n`, line);
  }
  return out;
}

// Markdown as HTML: { html, blocks: the top-level blocks, as blocks() gives them, headings: [{ level, text, id, line }],
// links: [{ line, raw, href, … }], problems: [{ line, what }] }. resolveLink(raw, line) gives { href, … } or
// { problem }.
export function renderMarkdown(source, { resolveLink = (raw) => ({ href: raw }) } = {}) {
  const lines = source.replace(/^﻿/, '').replace(/\r\n?/g, '\n').split('\n');
  if (lines.at(-1) === '') lines.pop();
  const ctx = { problems: [], headings: [], links: [], slugs: new Map(), resolveLink };
  const top = [];
  const html = blocks(
    lines.map((text, index) => ({ text, line: index + 1 })),
    ctx,
    top,
  );
  ctx.problems.sort((a, b) => a.line - b.line);
  return { html, blocks: top, headings: ctx.headings, links: ctx.links, problems: ctx.problems };
}

// ---- The config -------------------------------------------------------------------------------

const isText = (value) => typeof value === 'string' && value.trim() !== '';

// A PNG's width and height, from its header; null for a file that isn't one.
function pngSize(bytes) {
  if (bytes.length < 24 || bytes.readUInt32BE(0) !== 0x89504e47 || bytes.toString('ascii', 12, 16) !== 'IHDR') return null;
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

// site/site.json and package.json, with each fault in either: { config, pkg, problems: [{ where, what }] }. A config
// with any fault comes back as null, so that nothing is built from half of it.
export function loadSite(root = here) {
  const problems = [];
  const fault = (what, where = CONFIG) => problems.push({ where, what });
  let pkg = {};
  try {
    pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  } catch (error) {
    fault(`doesn't parse: ${error.message}`, 'package.json');
  }
  for (const key of ['name', 'version', 'author', 'license']) if (!isText(pkg[key])) fault(`no ${key}, which the site's pages give`, 'package.json');
  let config;
  try {
    config = JSON.parse(readFileSync(join(root, CONFIG), 'utf8'));
  } catch (error) {
    fault(existsSync(join(root, CONFIG)) ? `doesn't parse: ${error.message}` : 'missing');
    return { config: null, pkg, problems };
  }
  const exists = (path) => isText(path) && existsSync(join(root, path)) && statSync(join(root, path)).isFile();
  if (!isText(config.url) || !/^https:\/\/[^/]+\/(?:[^?#]*\/)?$/.test(config.url)) fault(`url is "${config.url}": an https address that ends in /`);
  if (!isText(config.repository) || !/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/.test(config.repository)) fault(`repository is "${config.repository}": https://github.com/<owner>/<name>`);
  if (!isText(config.image?.source) || !isText(config.image?.alt)) fault('image needs a source and an alt text');
  else if (!exists(config.image.source)) fault(`${config.image.source} doesn't exist`);
  else if (!pngSize(readFileSync(join(root, config.image.source)))) fault(`${config.image.source} isn't a PNG`);
  if (!isText(config.icon)) fault('icon is missing');
  else if (!exists(config.icon)) fault(`${config.icon} doesn't exist`);
  else if (!pngSize(readFileSync(join(root, config.icon)))) fault(`${config.icon} isn't a PNG`);
  if (!/^[A-Za-z0-9-]{8,128}$/.test(config.indexNowKey ?? '')) fault('indexNowKey is missing, or isn\'t 8 to 128 letters, digits and dashes');
  if (!Array.isArray(config.verification) || !config.verification.every((tag) => isText(tag?.name) && typeof tag?.content === 'string'))
    fault('verification is a list of { name, content }, a content empty until it is given');
  const page = (entry, what, fields) => {
    if (typeof entry !== 'object' || entry === null) return fault(`${what} is missing`);
    if (!isText(entry.source)) return fault(`${what} has no source`);
    if (!exists(entry.source)) fault(`${entry.source} doesn't exist`);
    else if (!entry.source.endsWith('.md')) fault(`${entry.source} isn't a Markdown file`);
    for (const field of fields) if (!isText(entry[field])) fault(`${entry.source}'s ${field} is empty`);
  };
  page(config.home, 'home', ['title', 'description']);
  page(config.notFound, 'notFound', ['title']);
  if (!Array.isArray(config.sections) || config.sections.length === 0) fault('sections is missing: a list of { name, pages }');
  else
    for (const section of config.sections) {
      if (!isText(section?.name)) fault('a section has no name');
      if (!Array.isArray(section?.pages) || section.pages.length === 0) fault(`the section "${section?.name}" has no pages`);
      else for (const entry of section.pages) page(entry, `a page of "${section.name}"`, ['label', 'title', 'description']);
      if (section?.loops !== undefined) loopFaults(section, fault);
    }
  if (config.fonts !== undefined) {
    if (!Array.isArray(config.fonts)) fault('fonts is a list of { source, licence, preload }');
    else {
      const names = new Set();
      for (const font of config.fonts) {
        if (!isText(font?.source) || !isText(font?.licence)) {
          fault('a font needs a source, its woff2 file, and a licence, the text of its licence');
          continue;
        }
        if (!exists(font.source)) fault(`${font.source} doesn't exist`);
        else if (!font.source.endsWith('.woff2') || readFileSync(join(root, font.source)).toString('latin1', 0, 4) !== 'wOF2') fault(`${font.source} isn't a woff2 font`);
        if (!exists(font.licence)) fault(`${font.licence} doesn't exist`);
        if (font.preload !== undefined && typeof font.preload !== 'boolean') fault(`${font.source}'s preload is true or false`);
        for (const path of [font.source, font.licence]) {
          const name = posix.basename(path);
          if (names.has(name)) fault(`two of the fonts' files are named ${name}: each goes to fonts/ under its own name`);
          names.add(name);
        }
      }
    }
  }
  return { config: problems.some((p) => p.where === CONFIG) ? null : config, pkg, problems };
}

// A section's loops, which the home page draws around the cycle's steps: on a numbered section, each from a page of
// the section to the same page or a later one, any two nested or apart, and a name where one is given. A loop with no
// name is a group of steps set apart, with no label.
function loopFaults(section, fault) {
  if (!section.numbered) fault(`the section "${section.name}" has loops but isn't numbered: loops are drawn in a numbered section`);
  if (!Array.isArray(section.loops)) return fault(`the section "${section.name}"'s loops is a list of { name, from, to }`);
  const index = new Map((Array.isArray(section.pages) ? section.pages : []).map((entry, i) => [entry?.source, i]));
  const ranges = [];
  for (const loop of section.loops) {
    const what = `a loop of "${section.name}"${isText(loop?.name) ? `, "${loop.name}",` : ''}`;
    if (loop?.name !== undefined && !isText(loop.name)) fault(`${what} has an empty name: give it one, or none to set its steps apart`);
    const from = index.get(loop?.from);
    const to = index.get(loop?.to);
    if (from === undefined || to === undefined) {
      fault(`${what} goes from ${loop?.from} to ${loop?.to}: each end is a page of the section`);
      continue;
    }
    if (from > to) {
      fault(`${what} ends before it starts`);
      continue;
    }
    ranges.push({ label: isText(loop.name) ? `"${loop.name}"` : `from ${loop.from}`, from, to });
  }
  for (let a = 0; a < ranges.length; a++)
    for (let b = a + 1; b < ranges.length; b++) {
      const [x, y] = [ranges[a], ranges[b]];
      const apart = x.to < y.from || y.to < x.from;
      const nested = (x.from <= y.from && y.to <= x.to) || (y.from <= x.from && x.to <= y.to);
      if (x.from === y.from && x.to === y.to) fault(`the loops ${x.label} and ${y.label} hold the same steps`);
      else if (!apart && !nested) fault(`the loops ${x.label} and ${y.label} overlap: two loops lie one inside the other, or apart`);
    }
}

const displayName = (pkg) => `${pkg.name[0].toUpperCase()}${pkg.name.slice(1)}`;

// ---- The pages --------------------------------------------------------------------------------

// The site's pages, each with its source, address, path in the built folder and Markdown copy.
function pagesOf(config) {
  const base = new URL(config.url).pathname;
  const home = { ...config.home, home: true, href: base, canonical: config.url, path: 'index.html', md: 'index.html.md' };
  const pages = [home];
  for (const section of config.sections)
    for (const entry of section.pages) {
      const name = posix.basename(entry.source, '.md');
      pages.push({ ...entry, section: section.name, href: `${base}${name}/`, canonical: `${config.url}${name}/`, path: `${name}/index.html`, md: `${name}/index.html.md` });
    }
  return pages;
}

// What a link in a page's source points to: another page, by its address; a file outside the pages, on GitHub at
// the build's commit; never a planning doc, a path outside the repository, a broken link or a broken anchor.
function resolverFor({ root, source, bySource, config, ref }) {
  return (raw) => {
    if (/^[a-z][a-z0-9+.-]*:/i.test(raw)) return /^(?:https?|mailto):/i.test(raw) ? { href: raw, absolute: raw } : { problem: `a link the site doesn't take, ${raw}` };
    if (raw.startsWith('//')) return { problem: `a link with no scheme, ${raw}: write https:` };
    const hash = raw.indexOf('#');
    const pathPart = hash < 0 ? raw : raw.slice(0, hash);
    const fragment = hash < 0 ? null : raw.slice(hash + 1);
    let path = pathPart;
    try {
      path = decodeURIComponent(pathPart);
    } catch {}
    const target = linkTarget(root, join(root, source), path);
    const rel = shownPath(root, target);
    if (rel.startsWith('..') || isAbsolute(rel)) return { problem: `a link outside the repository: ${raw}` };
    const fault = targetFault(root, target, fragment);
    if (fault) return { problem: `a broken link: ${fault}, ${raw}` };
    const suffix = fragment ? `#${fragment}` : '';
    const page = bySource.get(rel);
    if (page) {
      if (rel === source && pathPart === '') return { href: suffix, absolute: `${page.canonical}${suffix}`, page: rel };
      return { href: `${page.href}${suffix}`, absolute: `${page.canonical}${suffix}`, page: rel };
    }
    if (rel === 'docs' || rel.startsWith('docs/')) return { problem: `a link to a planning doc: ${raw}, where the site publishes only the guides` };
    const kind = statSync(target).isDirectory() ? 'tree' : 'blob';
    const address = `${config.repository}/${kind}/${ref}/${rel.split('/').map(encodeURIComponent).join('/')}${suffix}`;
    return { href: address, absolute: address };
  };
}

// The source with its links made absolute and its comments gone, as the page's Markdown copy.
function copyOf(source, links) {
  const lines = source.replace(/^﻿/, '').replace(/\r\n?/g, '\n').split('\n');
  const byLine = new Map();
  for (const link of links) if (link.absolute && link.absolute !== link.raw) byLine.set(link.line, [...(byLine.get(link.line) ?? []), link]);
  for (const [line, list] of byLine) {
    let text = lines[line - 1];
    let at = 0;
    for (const { raw, absolute } of list) {
      const index = text.indexOf(`](${raw}`, at);
      if (index === -1) continue;
      text = `${text.slice(0, index + 2)}${absolute}${text.slice(index + 2 + raw.length)}`;
      at = index + 2 + absolute.length;
    }
    lines[line - 1] = text;
  }
  const kept = [];
  let fence = null;
  let comment = false;
  let dropBlanks = false;
  for (const line of lines) {
    if (comment) {
      if (line.includes('-->')) comment = false;
      continue;
    }
    const marker = /^ {0,3}(`{3,}|~{3,})/.exec(line)?.[1];
    if (fence) {
      if (marker && marker[0] === fence[0] && marker.length >= fence.length) fence = null;
      kept.push(line);
      continue;
    }
    if (marker) fence = marker;
    else if (/^ {0,3}<!--/.test(line)) {
      comment = !line.slice(line.indexOf('<!--') + 4).includes('-->');
      dropBlanks = kept.length === 0 || kept.at(-1) === '';
      continue;
    }
    if (dropBlanks && line === '') continue;
    dropBlanks = false;
    kept.push(line);
  }
  return kept.join('\n');
}

// The first paragraph after a page's h1, as one line, and the first fence's language and lines.
function openingOf(text) {
  const chunks = text.replace(/\r\n?/g, '\n').split(/\n\s*\n/);
  const paragraph = chunks.find((chunk) => !/^\s*(?:#|<!--|```|~~~|>|[-*+] |\d+[.)] |\|)/.test(chunk));
  const fence = /^(`{3,}|~{3,})([^\n]*)\n([\s\S]*?)\n\1[ \t]*$/m.exec(text.replace(/\r\n?/g, '\n'));
  return {
    paragraph: paragraph ? paragraph.split('\n').map((line) => line.trim()).join(' ') : '',
    fence: fence ? { info: fence[2].trim(), lines: fence[3].split('\n') } : null,
  };
}
const firstSentence = (paragraph) => /^.*?[.!?](?=\s|$)/.exec(paragraph)?.[0] ?? paragraph;

function navOf(config, bySource, current) {
  const parts = ['<nav id="pages" class="site-nav" aria-label="Pages">'];
  for (const section of config.sections) {
    const tag = section.numbered ? 'ol' : 'ul';
    parts.push(`<p class="site-nav-k">${escapeText(section.name)}</p>`, `<${tag}>`);
    for (const entry of section.pages) {
      const page = bySource.get(entry.source);
      parts.push(`<li><a href="${escapeText(page.href)}"${page === current ? ' aria-current="page"' : ''}>${escapeText(entry.label)}</a></li>`);
    }
    parts.push(`</${tag}>`);
  }
  parts.push('</nav>');
  return parts.join('\n');
}

const stripTags = (html) => html.replace(/<[^>]*>/g, '');
const innerOf = (block) => block.html.replace(/^<h\d[^>]*>/, '').replace(/<\/h\d>\n?$/, '');
const isH1 = (block) => block?.kind === 'heading' && block.level === 1;

// The install guide: the first page of the first section. The header and the home page's first screen link it, by
// its label.
const installOf = (config, bySource) => bySource.get(config.sections[0].pages[0].source);

// The home page's h1 set in parts, its text unchanged: the name up to the first colon, the line after it, and the
// tail after the line's last comma. An h1 with no colon, or with any mark, stays whole.
function h1InParts(block) {
  const colon = block.text.indexOf(': ');
  if (colon === -1 || /[*_`[\]\\<>&]/.test(block.text)) return block.html;
  const rest = block.text.slice(colon + 2);
  const comma = rest.lastIndexOf(', ');
  const parts = [`<span class="h1-name">${escapeText(block.text.slice(0, colon + 1))}</span>`];
  if (comma === -1) parts.push(`<span class="h1-line">${escapeText(rest)}</span>`);
  else parts.push(`<span class="h1-line">${escapeText(rest.slice(0, comma + 1))}</span>`, `<span class="h1-tail">${escapeText(rest.slice(comma + 2))}</span>`);
  return `<h1 id="${escapeText(block.id)}">${parts.join(' ')}</h1>\n`;
}

// For each numbered section that names its loops, the home page's list that the cycle is drawn from: the top-level
// numbered list whose items link the section's pages in order, by the first link of each. [{ section, block }], with
// a null block where the home page holds no such list.
function cyclesOf(config, home) {
  return config.sections
    .filter((section) => section.numbered && section.loops?.length)
    .map((section) => ({
      section,
      block:
        home.rendered.blocks.find(
          (b) => b.kind === 'list' && b.ordered && b.items.length === section.pages.length && b.items.every((item, i) => item.links[0]?.page === section.pages[i].source),
        ) ?? null,
    }));
}

// The cycle: the list's items as several lists that keep their numbers, each loop a frame around its steps, labelled
// by its name, and a loop with no name set apart.
function cycleHtml(section, block) {
  const index = new Map(section.pages.map((entry, i) => [entry.source, i]));
  const loops = section.loops.map((loop) => ({ name: loop.name, from: index.get(loop.from), to: index.get(loop.to) })).sort((a, b) => a.from - b.from || b.to - a.to);
  const run = (from, to) => {
    const start = block.start + from;
    return `<ol${start !== 1 ? ` start="${start}"` : ''}>\n${block.items
      .slice(from, to + 1)
      .map((item) => `<li>${item.html}</li>\n`)
      .join('')}</ol>\n`;
  };
  const draw = (from, to, inside) => {
    let html = '';
    let at = from;
    const outer = inside.filter((loop) => !inside.some((other) => other !== loop && other.from <= loop.from && loop.to <= other.to));
    for (const loop of outer) {
      if (at < loop.from) html += run(at, loop.from - 1);
      const steps = draw(
        loop.from,
        loop.to,
        inside.filter((other) => other !== loop && loop.from <= other.from && other.to <= loop.to),
      );
      html += loop.name ? `<div class="loop"><p class="loop-name">${escapeText(loop.name)}</p>\n${steps}</div>\n` : `<div class="loop loop-apart">\n${steps}</div>\n`;
      at = loop.to + 1;
    }
    if (at <= to) html += run(at, to);
    return html;
  };
  return `<div class="cycle">\n${draw(0, section.pages.length - 1, loops)}</div>\n`;
}

// The home page's main: its first screen, down to its first h2, with the h1 set in parts, its first fence as the
// install lines, which select whole, and the links to the install guide and the repository; then each h2 a section.
// A list whose every item opens in bold is drawn as cards, and a list the cycle is drawn from as the cycle.
function homeMain({ config, page, install, cycles }) {
  const all = page.rendered.blocks;
  const firstH2 = all.findIndex((b) => b.kind === 'heading' && b.level === 2);
  const cycleOf = new Map(cycles.filter((c) => c.block).map((c) => [c.block, c.section]));
  let fence = false;
  const hero = (firstH2 === -1 ? all : all.slice(0, firstH2)).map((b) => {
    if (isH1(b)) return h1InParts(b);
    if (b.kind === 'fence' && !fence) {
      fence = true;
      return b.html.replace(/^<pre>/, '<pre class="install">');
    }
    return b.html;
  });
  hero.push(`<p class="hero-links"><a class="button" href="${escapeText(install.href)}">${escapeText(install.label)}</a> <a class="button button-quiet" href="${escapeText(config.repository)}">GitHub</a></p>\n`);
  const sections = [];
  for (const b of firstH2 === -1 ? [] : all.slice(firstH2)) {
    if (b.kind === 'heading' && b.level === 2) {
      sections.push({ id: b.id, parts: [b.html] });
      continue;
    }
    let html = b.html;
    if (cycleOf.has(b)) html = cycleHtml(cycleOf.get(b), b);
    else if (b.kind === 'list' && b.items.length > 1 && b.items.every((item) => item.html.startsWith('<strong>'))) html = html.replace(/^<(ul|ol)/, '<$1 class="cards"');
    sections.at(-1).parts.push(html);
  }
  return [
    `<div class="hero">\n${hero.join('')}</div>\n`,
    ...sections.map((section) => `<section class="part" aria-labelledby="${escapeText(section.id)}">\n${section.parts.join('')}</section>\n`),
  ].join('');
}

// A guide's main. Its head: the page's section, and where the section is numbered its step with a strip of the
// section's steps; the page's title as the h1, with the id of the source's own h1; its description; and, where the
// source opens with the generated block, the block's facts: each row of its table but the step, which the head gives
// already. The block's quote, the skill's description for the agent, gives way to the page's description. Then the
// list of the page's own h2s where it has two or more, the text, and the pages before and after it in the config's
// order, the home page first.
function guideMain({ config, bySource, pages, page, name }) {
  let rest = page.rendered.blocks;
  const h1 = isH1(rest[0]) ? rest[0] : null;
  if (h1) rest = rest.slice(1);
  let facts = '';
  if (page.rendered.text.replace(/^﻿/, '').startsWith(GUIDE_START)) {
    if (rest[0]?.kind === 'quote') rest = rest.slice(1);
    if (rest[0]?.kind === 'table') {
      const rows = rest[0].rows.filter((cells) => stripTags(cells[0]).trim() !== 'Step');
      facts = `<dl class="facts">\n${rows.map(([term, value = '']) => `<div><dt>${term}</dt><dd>${value}</dd></div>\n`).join('')}</dl>\n`;
      rest = rest.slice(1);
    }
  }
  const section = config.sections.find((s) => s.pages.some((entry) => entry.source === page.source));
  const step = section.pages.findIndex((entry) => entry.source === page.source);
  const head = [
    '<header class="page-head">\n',
    `<p class="kicker"><span>${escapeText(section.name)}</span>${section.numbered ? ` · <span>Step ${step + 1} of ${section.pages.length}</span>` : ''}</p>\n`,
  ];
  if (section.numbered)
    head.push(
      `<ol class="strip">\n${section.pages
        .map((entry, i) => {
          const target = bySource.get(entry.source);
          return `<li><a href="${escapeText(target.href)}" title="${escapeText(entry.label)}"${target === page ? ' aria-current="step"' : ''}>${i + 1}</a></li>\n`;
        })
        .join('')}</ol>\n`,
    );
  head.push(`<h1 id="${escapeText(h1 ? h1.id : slugify(page.title))}">${escapeText(page.title)}</h1>\n`, `<p class="lede">${escapeText(page.description)}</p>\n`, facts, '</header>\n');
  const h2s = rest.filter((b) => b.kind === 'heading' && b.level === 2);
  const toc =
    h2s.length < 2
      ? ''
      : `<nav class="toc" aria-label="On this page">\n<p class="toc-k">On this page</p>\n<ul>\n${h2s.map((h) => `<li><a href="#${escapeText(h.id)}">${stripTags(innerOf(h))}</a></li>\n`).join('')}</ul>\n</nav>\n`;
  const at = pages.indexOf(page);
  const label = (target) => escapeText(target.home ? name : target.label);
  const pager = [
    at > 0 ? `<a class="pager-prev" rel="prev" href="${escapeText(pages[at - 1].href)}"><span aria-hidden="true">←</span> ${label(pages[at - 1])}</a>\n` : '',
    at < pages.length - 1 ? `<a class="pager-next" rel="next" href="${escapeText(pages[at + 1].href)}">${label(pages[at + 1])} <span aria-hidden="true">→</span></a>\n` : '',
  ].join('');
  return `${head.join('')}${toc}<div class="page-text">\n${rest.map((b) => b.html).join('')}</div>\n<div class="pager">\n${pager}</div>\n`;
}

// A page's whole HTML. kind is home, guide or 404; nav is the list of pages, which the home page leaves to its cycle.
function pageHtml({ config, pkg, site, page, kind, main, nav, install, jsonLd }) {
  const base = new URL(config.url).pathname;
  const name = displayName(pkg);
  const notFound = kind === '404';
  const title = page.home || notFound || page.title.includes(name) ? page.title : `${page.title} · ${name}`;
  const owner = new URL(config.repository).pathname.split('/')[1];
  const head = [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${escapeText(title)}</title>`,
  ];
  if (notFound) head.push('<meta name="robots" content="noindex">');
  else
    head.push(
      `<meta name="description" content="${escapeText(page.description)}">`,
      `<link rel="canonical" href="${escapeText(page.canonical)}">`,
      `<link rel="alternate" type="text/markdown" href="${escapeText(`${base}${page.md}`)}">`,
    );
  head.push(`<link rel="icon" type="image/png" href="${base}icon.png">`);
  if (!notFound)
    head.push(
      '<meta property="og:type" content="website">',
      `<meta property="og:site_name" content="${escapeText(name)}">`,
      `<meta property="og:title" content="${escapeText(title)}">`,
      `<meta property="og:description" content="${escapeText(page.description)}">`,
      `<meta property="og:url" content="${escapeText(page.canonical)}">`,
      `<meta property="og:image" content="${escapeText(`${config.url}social-preview.png`)}">`,
      `<meta property="og:image:width" content="${site.image.width}">`,
      `<meta property="og:image:height" content="${site.image.height}">`,
      `<meta property="og:image:alt" content="${escapeText(config.image.alt)}">`,
      '<meta name="twitter:card" content="summary_large_image">',
    );
  if (page.home) for (const tag of config.verification) if (tag.content.trim()) head.push(`<meta name="${escapeText(tag.name)}" content="${escapeText(tag.content.trim())}">`);
  for (const href of site.preloads) head.push(`<link rel="preload" href="${escapeText(href)}" as="font" type="font/woff2" crossorigin>`);
  head.push('<style data-site>', site.css, '</style>');
  if (jsonLd) head.push('<script type="application/ld+json">', JSON.stringify(jsonLd, null, 2).replace(/</g, '\\u003c'), '</script>');
  const markdownLink = notFound ? '' : ` · <a href="${escapeText(`${base}${page.md}`)}">This page in Markdown</a>`;
  return [
    '<!doctype html>',
    '<html lang="en">',
    '<head>',
    ...head,
    '</head>',
    `<body class="page-${kind}">`,
    '<header class="site-head">',
    `<a class="site-brand" href="${base}"><img src="${base}icon.png" alt="" width="28" height="28">${escapeText(name)}</a>`,
    `<a class="site-link" href="${escapeText(install.href)}"${install === page ? ' aria-current="page"' : ''}>${escapeText(install.label)}</a>`,
    ...(nav ? ['<a class="site-link site-to-pages" href="#pages">Pages</a>'] : []),
    `<a class="site-link" href="${escapeText(config.repository)}">GitHub</a>`,
    '</header>',
    '<main id="main" class="site-main">',
    main.trimEnd(),
    '</main>',
    ...(nav ? [nav] : []),
    '<footer class="site-foot">',
    `<p><b>${escapeText(name)} ${escapeText(pkg.version)}</b>, free and open source under the ${escapeText(pkg.license)} license, by <a href="https://github.com/${escapeText(owner)}">${escapeText(pkg.author)}</a>.</p>`,
    `<p><a href="${escapeText(config.repository)}">Its repository on GitHub</a>${markdownLink}</p>`,
    '</footer>',
    '</body>',
    '</html>',
    '',
  ].join('\n');
}

// A font's address in the stylesheet, url(fonts/<file>), which the build roots at the site's path.
const FONT_URL = /url\(\s*(['"]?)fonts\/([^'")\s]+)\1\s*\)/g;

// The whole site from a repository's files, in memory: { files: Map of each path to its text or bytes, pages,
// notFound, cycles, addresses, config, problems: [{ where, what }] }. ref names the commit that links to GitHub point
// at, and lastmod(source) gives a source's date for the sitemap, or null.
export function buildSite({ root = here, ref = 'master', lastmod = () => null } = {}) {
  const { config, pkg, problems } = loadSite(root);
  const empty = { files: new Map(), pages: [], cycles: [], addresses: [], config, problems };
  if (!config || problems.length > 0) return empty;
  const base = new URL(config.url).pathname;
  const css = existsSync(join(root, SITE_CSS)) ? readFileSync(join(root, SITE_CSS), 'utf8').replace(/\r\n?/g, '\n').trim() : '';
  if (!css) problems.push({ where: SITE_CSS, what: 'missing or empty' });
  const fonts = (config.fonts ?? []).map((font) => ({ ...font, name: posix.basename(font.source), licenceName: posix.basename(font.licence) }));
  const imageBytes = readFileSync(join(root, config.image.source));
  const site = {
    css: css.replace(FONT_URL, (whole, quote, file) => `url(${quote}${base}fonts/${file}${quote})`),
    preloads: fonts.filter((font) => font.preload).map((font) => `${base}fonts/${font.name}`),
    image: pngSize(imageBytes),
  };
  const pages = pagesOf(config);
  const bySource = new Map(pages.map((page) => [page.source, page]));
  const install = installOf(config, bySource);
  const name = displayName(pkg);
  const files = new Map();
  const render = (page) => {
    const text = readFileSync(join(root, page.source), 'utf8');
    const rendered = renderMarkdown(text, { resolveLink: resolverFor({ root, source: page.source, bySource, config, ref }) });
    for (const { line, what } of rendered.problems) problems.push({ where: `${page.source}:${line}`, what });
    if (!isH1(rendered.blocks[0])) problems.push({ where: page.source, what: "doesn't open with an h1: a page's source opens with its h1, which the page's head takes" });
    return { text, ...rendered };
  };
  for (const page of pages) page.rendered = render(page);
  const home = pages.find((page) => page.home);
  const cycles = cyclesOf(config, home);
  for (const page of pages) {
    let jsonLd = null;
    let main;
    if (page.home) {
      const { paragraph } = openingOf(page.rendered.text);
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name,
        description: firstSentence(paragraph),
        url: config.url,
        applicationCategory: 'DeveloperApplication',
        softwareVersion: pkg.version,
        license: `https://spdx.org/licenses/${pkg.license}.html`,
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        author: { '@type': 'Person', name: pkg.author, url: `https://github.com/${new URL(config.repository).pathname.split('/')[1]}` },
        image: `${config.url}social-preview.png`,
        sameAs: [config.repository],
      };
      main = homeMain({ config, page, install, cycles });
    } else main = guideMain({ config, bySource, pages, page, name });
    page.html = pageHtml({ config, pkg, site, page, kind: page.home ? 'home' : 'guide', main, nav: page.home ? null : navOf(config, bySource, page), install, jsonLd });
    files.set(page.path, page.html);
    files.set(page.md, copyOf(page.rendered.text, page.rendered.links));
  }
  const notFound = { ...config.notFound, notFound: true, path: '404.html' };
  notFound.rendered = render(notFound);
  notFound.html = pageHtml({ config, pkg, site, page: notFound, kind: '404', main: `<div class="page-text">\n${notFound.rendered.html}</div>\n`, nav: navOf(config, bySource, null), install });
  files.set('404.html', notFound.html);
  files.set(`${config.indexNowKey}.txt`, config.indexNowKey);
  files.set('icon.png', readFileSync(join(root, config.icon)));
  files.set('social-preview.png', imageBytes);
  for (const font of fonts) {
    files.set(`fonts/${font.name}`, readFileSync(join(root, font.source)));
    files.set(`fonts/${font.licenceName}`, readFileSync(join(root, font.licence)));
  }
  const xml = (text) => escapeText(text).replace(/'/g, '&apos;');
  files.set(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
      .map((page) => {
        const date = lastmod(page.source);
        return `<url><loc>${xml(page.canonical)}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>\n`;
      })
      .join('')}</urlset>\n`,
  );
  const { paragraph, fence } = openingOf(home.rendered.text);
  const llms = [`# ${name}`, '', `> ${paragraph}`, ''];
  if (fence) llms.push('Install it:', '', `\`\`\`${fence.info}`, ...fence.lines, '```', '');
  for (const section of config.sections) {
    llms.push(`## ${section.name}`, '');
    for (const entry of section.pages) llms.push(`- [${entry.title}](${config.url}${bySource.get(entry.source).md}): ${entry.description}`);
    llms.push('');
  }
  files.set('llms.txt', `${llms.join('\n').trimEnd()}\n`);
  return { files, pages, notFound, cycles, fonts, addresses: pages.map((page) => page.canonical), config, problems };
}

// Each source's date in the sitemap: the day of the last commit that changed it, from git's log, or null where git
// has none.
export function lastmodsFromGit(root = here) {
  const run = spawnSync('git', ['log', '--format=%x00%cs', '--name-only', '--no-renames'], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 28 });
  if (run.status !== 0) return () => null;
  const dates = new Map();
  let date = null;
  for (const line of run.stdout.split('\n')) {
    if (line.startsWith('\0')) date = line.slice(1);
    else if (line && !dates.has(line)) dates.set(line, date);
  }
  return (source) => dates.get(source) ?? null;
}

export function writeSite(files, folder) {
  for (const [path, body] of files) {
    const file = join(folder, ...path.split('/'));
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, body);
  }
}

// ---- The check's rules ------------------------------------------------------------------------

const LOADING_RELS = new Set(['stylesheet', 'icon', 'apple-touch-icon', 'preload', 'prefetch', 'modulepreload', 'manifest', 'preconnect', 'dns-prefetch', 'prerender']);
const SVG_PAINT = ['fill', 'stroke', 'stop-color', 'color', 'flood-color', 'lighting-color'];
const PAINT_OK = /^(?:none|currentcolor|transparent|inherit|var\(\s*--[\w-]+\s*\)|url\(\s*#[^)]+\))$/i;

// A built page's faults: other than one h1; a script, but the home page's one JSON-LD block; an on* attribute;
// anything loaded from another host or from outside the site; a raw colour in a style attribute or in an SVG's paint,
// where colours come from the stylesheet; an id given twice. base is the site's path, site its address.
export function pageProblems(html, { base, site, home = false }) {
  const problems = [];
  const { elements } = readHtml(html);
  const own = (address) => {
    if (address.startsWith('data:') || address.startsWith('#')) return true;
    if (address.startsWith(site)) return true;
    if (/^[a-z][a-z0-9+.-]*:/i.test(address) || address.startsWith('//')) return false;
    return !address.startsWith('/') || address.startsWith(base);
  };
  const cssLoads = (css, line) => {
    if (/@import\b/i.test(css)) problems.push({ line, what: 'an @import' });
    for (const m of css.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/gi)) if (!own(m[2].trim())) problems.push({ line, what: `loads url(${m[2].trim()}), from another host` });
  };
  const h1s = elements.filter((element) => element.name === 'h1');
  if (h1s.length !== 1) problems.push({ line: h1s[1]?.line ?? elements.find((element) => element.name === 'body')?.line ?? 1, what: `${h1s.length} h1s: a page has one` });
  const ids = new Set();
  let jsonLd = 0;
  for (const element of elements) {
    for (const [name] of element.attrs) if (/^on/i.test(name)) problems.push({ line: element.line, what: `an on* attribute, ${name}` });
    if (element.attrs.has('id')) {
      const id = element.attrs.get('id');
      if (ids.has(id)) problems.push({ line: element.line, what: `the id "${id}" twice` });
      ids.add(id);
    }
    if (element.name === 'script') {
      const isJsonLd = (element.attrs.get('type') ?? '').toLowerCase() === 'application/ld+json' && !element.attrs.has('src');
      if (!(home && isJsonLd && jsonLd++ === 0)) problems.push({ line: element.line, what: 'a script: a page runs none, and only the home page holds one JSON-LD block' });
    }
    const loads = [];
    if (element.attrs.has('src')) loads.push(element.attrs.get('src'));
    if (element.attrs.has('srcset')) loads.push(...element.attrs.get('srcset').split(',').map((part) => part.trim().split(/\s+/)[0]).filter(Boolean));
    if (element.name === 'object' && element.attrs.has('data')) loads.push(element.attrs.get('data'));
    if (element.name === 'link' && (element.attrs.get('rel') ?? '').toLowerCase().split(/\s+/).some((rel) => LOADING_RELS.has(rel))) loads.push(element.attrs.get('href') ?? '');
    for (const address of loads) if (!own(address)) problems.push({ line: element.line, what: `loads ${address}, from another host or from outside the site` });
    if (element.name === 'style') cssLoads(html.slice(element.start, element.end), element.line);
    if (element.attrs.has('style')) {
      const style = element.attrs.get('style');
      cssLoads(style, element.line);
      for (const declaration of style.split(';')) {
        const colon = declaration.indexOf(':');
        if (colon !== -1 && rawColourIn(declaration.slice(colon + 1))) problems.push({ line: element.line, what: `a raw colour in style="${declaration.trim()}": a page's colours come from site.css` });
      }
    }
    if (element.name === 'svg' || element.ancestors.some((ancestor) => ancestor.name === 'svg'))
      for (const name of SVG_PAINT)
        if (element.attrs.has(name) && !PAINT_OK.test(element.attrs.get(name).trim()))
          problems.push({ line: element.line, what: `${name}="${element.attrs.get(name)}" in an SVG: a raw colour, where currentColor or var(--…) takes one from site.css` });
  }
  return problems;
}

// The contrast of two opaque hex colours, by WCAG's relative luminance: 1 to 21.
function contrast(a, b) {
  const luminance = (hex) => {
    const digits = hex.length === 4 ? [...hex.slice(1)].map((c) => c + c) : [hex.slice(1, 3), hex.slice(3, 5), hex.slice(5, 7)];
    const [r, g, b] = digits.map((pair) => parseInt(pair, 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

// A stylesheet's blocks of declarations, { selector, body, start }, with its comments blanked out so that its offsets
// still give each line. A block that holds other blocks, as @media does, gives its inner ones.
function cssBlocks(css) {
  const blocks = [];
  const stack = [];
  let from = 0;
  for (let i = 0; i < css.length; i++) {
    if (css[i] === '{') {
      if (stack.length) stack.at(-1).nested = true;
      stack.push({ selector: css.slice(from, i).trim(), start: i + 1, nested: false });
      from = i + 1;
    } else if (css[i] === '}') {
      const block = stack.pop();
      if (block && !block.nested) blocks.push({ selector: block.selector, body: css.slice(block.start, i), start: block.start });
      from = i + 1;
    } else if (css[i] === ';' && stack.length === 0) from = i + 1;
  }
  return blocks;
}

const ROLE = /^--(?:(?:bg|ink|accent)(?:-[\w-]+)?|on-[\w-]+|focus)$/;
const OPAQUE_HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
const ratio = (value) => (Math.floor(value * 10) / 10).toFixed(1);

// site.css's faults: a variable it uses and doesn't declare; a raw colour outside :root, where the palette is
// declared; an @import, or a url() to anything but a font that site.json lists, as fonts/<file>; an @font-face with no
// font-display. Then the palette's contrast, read from the names of the variables in :root, each a role's colour as
// an opaque hex: each --ink* and --accent* on each --bg*, and each --on-<x> on --<x>, at 4.5 to 1, as WCAG AA asks of
// text; --focus on each --bg* at 3 to 1, as it asks of a focus ring. fonts holds the file names that site.json lists.
// [{ line, what }].
export function cssProblems(css, { fonts = [] } = {}) {
  const problems = [];
  const text = css.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' '));
  const lineAt = (index) => text.slice(0, index).split('\n').length;
  const declared = new Set([...text.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
  for (const m of text.matchAll(/var\(\s*(--[\w-]+)/g)) if (!declared.has(m[1])) problems.push({ line: lineAt(m.index), what: `${m[1]} isn't declared in site.css` });
  if (/@import\b/i.test(text)) problems.push({ line: lineAt(text.search(/@import\b/i)), what: 'an @import' });
  const palette = new Map();
  for (const block of cssBlocks(text)) {
    const root = block.selector === ':root';
    if (/^@font-face$/i.test(block.selector) && !/(?:^|[;\s])font-display\s*:/i.test(block.body)) problems.push({ line: lineAt(block.start), what: 'an @font-face with no font-display: swap shows the text at once' });
    let at = block.start;
    for (const declaration of block.body.split(';')) {
      const colon = declaration.indexOf(':');
      const name = colon === -1 ? '' : declaration.slice(0, colon).trim();
      const value = colon === -1 ? '' : declaration.slice(colon + 1).trim();
      const line = lineAt(at + declaration.search(/\S|$/));
      if (value && !root && rawColourIn(value)) problems.push({ line, what: `a raw colour, ${value}: only :root holds one, as a variable` });
      for (const m of value.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/gi)) {
        const file = /^fonts\/([^/]+)$/.exec(m[2].trim())?.[1];
        if (!file || !fonts.includes(file)) problems.push({ line, what: `loads url(${m[2].trim()}): not a font that ${CONFIG} lists` });
      }
      if (root && ROLE.test(name)) palette.set(name, { value, line });
      at += declaration.length + 1;
    }
  }
  const colours = new Map();
  for (const [name, { value, line }] of palette) {
    if (OPAQUE_HEX.test(value)) colours.set(name, { hex: value, line });
    else problems.push({ line, what: `${name} is ${value}: a role's colour is an opaque hex, so its contrast can be read` });
  }
  const named = (pattern) => [...colours.keys()].filter((name) => pattern.test(name));
  const grounds = named(/^--bg(?:-|$)/);
  const pair = (fore, ground, least, what) => {
    const value = contrast(colours.get(fore).hex, colours.get(ground).hex);
    if (value < least) problems.push({ line: colours.get(fore).line, what: `${fore} on ${ground} is ${ratio(value)} to 1: ${what}` });
  };
  for (const fore of named(/^--(?:ink|accent)(?:-|$)/)) for (const ground of grounds) pair(fore, ground, 4.5, 'text needs 4.5');
  for (const fore of named(/^--on-/)) {
    const ground = `--${fore.slice('--on-'.length)}`;
    if (colours.has(ground)) pair(fore, ground, 4.5, 'text needs 4.5');
    else if (!palette.has(ground)) problems.push({ line: colours.get(fore).line, what: `${fore} has no ${ground} in :root to stand on` });
  }
  if (colours.has('--focus')) for (const ground of grounds) pair('--focus', ground, 3, 'a focus ring needs 3');
  return problems;
}

// The check's rules for the site, with no network and no git: the config, the sources and every guide as a page
// once, unique addresses, titles and descriptions, a build with no problem, each page's HTML, the home page linking
// every page and holding the list each cycle is drawn from, the stylesheet with its palette's contrast, the fonts'
// weight, and every manifest's homepage. { errors, warnings, pageCount }.
export function siteProblems(root = here) {
  const errors = [];
  const warnings = [];
  const built = buildSite({ root });
  errors.push(...built.problems);
  if (!built.config || built.pages.length === 0) return { errors, warnings, pageCount: 0 };
  const { config, pages } = built;
  const base = new URL(config.url).pathname;
  const count = (values) => values.reduce((map, value) => map.set(value, (map.get(value) ?? 0) + 1), new Map());
  for (const [source, n] of count(pages.map((page) => page.source))) if (n > 1) errors.push({ where: CONFIG, what: `${source} is a page twice` });
  for (const [address, n] of count(pages.map((page) => page.href))) if (n > 1) errors.push({ where: CONFIG, what: `two pages at ${address}` });
  for (const [title, n] of count(pages.map((page) => page.title))) if (n > 1) errors.push({ where: CONFIG, what: `the title "${title}" is on two pages` });
  for (const [description, n] of count(pages.map((page) => page.description))) if (n > 1) errors.push({ where: CONFIG, what: `the description "${description}" is on two pages` });
  for (const page of pages)
    if (page.description.length > DESCRIPTION_CHARS) warnings.push({ where: CONFIG, what: `${page.source}'s description is ${page.description.length} characters, over ${DESCRIPTION_CHARS} characters, past which a search result cuts it` });
  const guides = existsSync(join(root, GUIDES)) ? readdirSync(join(root, GUIDES)).filter((name) => name.endsWith('.md')).map((name) => `${GUIDES}/${name}`) : [];
  const sources = new Set(pages.map((page) => page.source));
  for (const guide of guides) if (!sources.has(guide)) errors.push({ where: guide, what: `a guide with no page on the site: add it to ${CONFIG}` });
  for (const page of [...pages, built.notFound]) {
    const where = `site ${page.href ?? `${base}404.html`}`;
    for (const { line, what } of pageProblems(page.html, { base, site: config.url, home: Boolean(page.home) })) errors.push({ where: `${where}, line ${line}`, what });
  }
  const home = pages.find((page) => page.home);
  const linked = new Set(home.rendered.links.map((link) => link.page).filter(Boolean));
  for (const page of pages) if (!page.home && !linked.has(page.source)) errors.push({ where: home.source, what: `doesn't link ${page.source}, a page of the site` });
  for (const { section, block } of built.cycles)
    if (!block) errors.push({ where: home.source, what: `holds no numbered list of "${section.name}"'s pages in their order, which the cycle is drawn from: the page shows it as a plain list` });
  if (existsSync(join(root, SITE_CSS)))
    for (const { line, what } of cssProblems(readFileSync(join(root, SITE_CSS), 'utf8').replace(/\r\n?/g, '\n'), { fonts: built.fonts.map((font) => font.name) }))
      errors.push({ where: `${SITE_CSS}:${line}`, what });
  const weight = built.fonts.reduce((sum, font) => sum + statSync(join(root, font.source)).size, 0);
  if (weight > FONT_KB * 1024) warnings.push({ where: CONFIG, what: `the fonts weigh ${Math.round(weight / 1024)} KB, past ${FONT_KB} KB, which a reader's first page loads` });
  for (const path of MANIFESTS) {
    if (!existsSync(join(root, path))) continue;
    let homepage;
    try {
      homepage = JSON.parse(readFileSync(join(root, path), 'utf8')).homepage;
    } catch {
      continue; // the manifests' own section says it doesn't parse
    }
    if (homepage !== config.url) errors.push({ where: path, what: `homepage is ${homepage}, not the site, ${config.url}` });
  }
  return { errors, warnings, pageCount: pages.length };
}

// ---- IndexNow, the server and the command line ------------------------------------------------

const ANSWERS = {
  200: 'the addresses were submitted',
  202: 'the addresses were received, and the key is still to be checked',
  400: 'a bad format',
  403: "the key isn't valid: its file isn't served yet, or doesn't hold it",
  422: "addresses outside the host, or a key off IndexNow's pattern",
  429: 'too many requests',
};

// Tells IndexNow, which shares it with every engine that takes it, the site's addresses. The key's file sits in the
// site's folder, which covers the addresses under it. { ok, status, line }; it never throws.
export async function pingIndexNow({ config, addresses, fetch = globalThis.fetch }) {
  const body = { host: new URL(config.url).host, key: config.indexNowKey, keyLocation: `${config.url}${config.indexNowKey}.txt`, urlList: addresses };
  try {
    const response = await fetch(INDEXNOW, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(body) });
    const answer = ANSWERS[response.status];
    return { ok: response.status === 200 || response.status === 202, status: response.status, line: `IndexNow answered ${response.status}${answer ? `: ${answer}` : ''}, for ${addresses.length} addresses` };
  } catch (error) {
    return { ok: false, status: null, line: `IndexNow couldn't be reached: ${error.cause?.message ?? error.message}` };
  }
}

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
};

// Serves a built site on localhost as GitHub Pages does: under the site's path, a folder's address without its
// slash redirected, and the 404 page with status 404. { server, url }.
export function serveSite(folder, { port = 0, basePath = '/gradatim/' } = {}) {
  const real = resolve(folder);
  const server = createServer((request, response) => {
    const send = (status, body, type, headers = {}) => {
      response.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store', ...headers });
      response.end(body);
    };
    const notFound = () => send(404, existsSync(join(real, '404.html')) ? readFileSync(join(real, '404.html')) : 'Not found', TYPES['.html']);
    let path = '';
    try {
      path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    } catch {
      return notFound();
    }
    if (path === '/') return send(302, '', TYPES['.txt'], { Location: basePath });
    if (!path.startsWith(basePath)) return notFound();
    const file = resolve(real, path.slice(basePath.length));
    if (file !== real && !file.startsWith(`${real}${sep}`)) return notFound();
    if (existsSync(file) && statSync(file).isDirectory()) {
      if (!path.endsWith('/')) return send(301, '', TYPES['.txt'], { Location: `${path}/` });
      return existsSync(join(file, 'index.html')) ? send(200, readFileSync(join(file, 'index.html')), TYPES['.html']) : notFound();
    }
    if (existsSync(file)) return send(200, readFileSync(file), TYPES[extname(file)] ?? 'application/octet-stream');
    return notFound();
  });
  return new Promise((done, fail) => {
    server.once('error', fail);
    server.listen(port, '127.0.0.1', () => done({ server, url: `http://localhost:${server.address().port}${basePath}` }));
  });
}

const USAGE = 'npm run site -- [--out <folder>] [--serve] [--url <base>] [--ping]';

// The command line, with its world passed in: returns the exit code; with --serve it serves until stopped.
export async function main(argv, { root = here, fetch = globalThis.fetch, log = console.log, env = process.env } = {}) {
  const options = { out: null, serve: false, ping: false, url: null };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--serve') options.serve = true;
    else if (arg === '--ping') options.ping = true;
    else if ((arg === '--out' || arg === '--url') && argv[i + 1] && !argv[i + 1].startsWith('--')) options[arg.slice(2)] = argv[++i];
    else {
      log(`refused: "${arg}" isn't an option, or takes a value: ${USAGE}`);
      return 1;
    }
  }
  const built = buildSite({ root, ref: env.GITHUB_SHA || 'master', lastmod: options.ping ? () => null : lastmodsFromGit(root) });
  if (built.problems.length > 0) {
    for (const { where, what } of built.problems) log(`${options.ping ? '::warning::' : 'error    '}${where}  ${what}`);
    return options.ping ? 0 : 1;
  }
  const { config } = built;
  if (options.url !== null) {
    const asked = options.url.endsWith('/') ? options.url : `${options.url}/`;
    if (asked !== config.url) {
      log(`refused: ${asked} isn't the site's address in ${CONFIG}, ${config.url}. Change it there first: every page's canonical address and the sitemap follow it.`);
      return 1;
    }
  }
  if (options.ping) {
    const result = await pingIndexNow({ config, addresses: built.addresses, fetch });
    log(result.ok ? result.line : `::warning::${result.line}`);
    return 0;
  }
  if (options.out && existsSync(options.out) && readdirSync(options.out).length > 0) {
    log(`refused: ${options.out} isn't empty: --out takes a new or empty folder`);
    return 1;
  }
  const folder = options.out ?? mkdtempSync(join(tmpdir(), 'gradatim-site-'));
  writeSite(built.files, folder);
  log(`built ${built.pages.length} pages and a 404 page, ${built.files.size} files, into ${folder}`);
  if (options.serve) {
    const { url } = await serveSite(folder, { port: 0, basePath: new URL(config.url).pathname });
    log(`serving ${url} until stopped`);
    return new Promise(() => {});
  }
  return 0;
}

function startedHere() {
  try {
    return Boolean(process.argv[1]) && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
}

if (startedHere()) process.exitCode = await main(process.argv.slice(2));
