import assert from 'node:assert/strict';
import { test } from 'node:test';
import { listItems } from './list.js';

test('each book is a line, with its shelf below its title', () => {
  assert.equal(listItems([{ title: 'Dune', shelf: 'To read' }]), '<li>Dune<br><small>To read</small></li>');
});

test('a title is escaped', () => {
  assert.equal(listItems([{ title: 'A <b> & C', shelf: 'Reading' }]), '<li>A &#60;b&#62; &#38; C<br><small>Reading</small></li>');
});

test('with no books, the list says so', () => {
  assert.equal(listItems([]), '<li class="empty">No books yet.</li>');
});
