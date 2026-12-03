// Gradatim demo: final, 2026-11-14
// A reader adds a book to a shelf by its ISBN, and a wrong ISBN is refused, drawn from the task's criteria (BOK-3).
export const app = { start: 'npm run build && npm run preview -- --port 4173 --strictPort', url: 'http://localhost:4173' };
export const size = { width: 1280, height: 720 };

export default async (page, demo) => {
  // Entry: where a user starts.
  await demo.chapter('Your shelves');
  await demo.caption('Shelf opens on your shelves: Reading, To read and Finished, made for you on its first open');
  await demo.goto('/');

  // Context: what is around them.
  await demo.chapter('Three shelves, no books yet');
  await demo.caption('Each shelf is empty for now: a book goes on the shelf you pick when you add it');
  await demo.see(page.getByRole('region', { name: 'To read' }));
  await demo.caption('Add a book, at the top, opens a form with two fields: the ISBN and the shelf');
  await demo.click(page.getByRole('link', { name: 'Add a book' }));

  // Action: the main thing the demo shows.
  await demo.chapter('Add a book by its ISBN');
  await demo.caption('Type the ISBN, with or without its dashes; this one has a typo in its last digit');
  await demo.fill(page.getByLabel('ISBN'), '978-0-14-044913-7');
  await demo.caption('Pick the shelf it goes on, then Add: Shelf checks the ISBN before it saves anything');
  await demo.choose(page.getByLabel('Shelf'), 'To read');
  await demo.click(page.getByRole('button', { name: 'Add' }));

  // Variation: a wrong ISBN is refused, and nothing is saved.
  await demo.chapter('A wrong ISBN is refused');
  await demo.caption('The check digit is wrong: Shelf says so above the button, keeps you here and saves nothing');
  await demo.see(page.getByRole('heading', { level: 1, name: 'Add a book' }));
  await demo.caption('Type it again with its last digit right, a 6, and Add: this time the ISBN checks out');
  await demo.fill(page.getByLabel('ISBN'), '978-0-14-044913-6');
  await demo.click(page.getByRole('button', { name: 'Add' }));

  // Result: the outcome, held at the end.
  await demo.chapter('On its shelf at once');
  await demo.caption('Back on your shelves, the book waits on To read by its ISBN, saved on this device');
  await demo.see(page.getByRole('region', { name: 'To read' }));
  await demo.end();
};
