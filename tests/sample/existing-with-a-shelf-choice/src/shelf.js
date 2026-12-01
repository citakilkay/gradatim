import { createServer } from 'node:http';

const books = [];

// The shelves a reader picks from when they add a book.
const SHELVES = ['To read', 'Reading', 'Finished'];

const escape = (text) => String(text).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

// The page: a form that adds a book by its title onto the shelf the reader picks, and every book with its shelf.
const page = () => `<!doctype html>
<meta charset="utf-8">
<title>Shelf</title>
<h1>Shelf</h1>
<form method="post" action="/books">
  <input name="title" placeholder="Title" required>
  <select name="shelf">
${SHELVES.map((shelf) => `    <option>${escape(shelf)}</option>`).join('\n')}
  </select>
  <button>Add</button>
</form>
<ul>
${books.map((book) => `  <li>${escape(book.title)} · ${escape(book.shelf)}</li>`).join('\n')}
</ul>
`;

createServer((request, response) => {
  if (request.method === 'POST' && request.url === '/books') {
    let body = '';
    request.on('data', (chunk) => (body += chunk));
    request.on('end', () => {
      const form = request.headers['content-type']?.startsWith('application/x-www-form-urlencoded');
      const fields = form ? Object.fromEntries(new URLSearchParams(body)) : JSON.parse(body);
      // A book goes on the shelf the reader picked, or on "To read" when none of the three is named.
      // TODO: shelves the reader names, and moving a book between them.
      const shelf = SHELVES.includes(fields.shelf) ? fields.shelf : 'To read';
      books.push({ title: fields.title, shelf });
      if (form) response.writeHead(303, { location: '/' }).end();
      else response.writeHead(201).end();
    });
    return;
  }
  if (request.url === '/books') {
    response.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(books));
    return;
  }
  response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(page());
}).listen(3000);
