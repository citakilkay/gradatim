// The phone page's list: each book on a line of its own, with its shelf below its title.
const escape = (text) => String(text).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

export function listItems(books) {
  if (books.length === 0) return '<li class="empty">No books yet.</li>';
  return books.map((book) => `<li>${escape(book.title)}<br><small>${escape(book.shelf)}</small></li>`).join('\n');
}
