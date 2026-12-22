// Gradatim demo: draft
// <What it shows, in one sentence>, drawn from <the task's criteria | the stories delivered | the user's words>.
export const app = { start: '<the command that serves the app>', url: '<its address>' };
export const size = { width: 1280, height: 720 };

// Five beats: entry, context, action, variation, result. Each opens with its card, a title alone; then captions near
// the top of the video, under 120 characters: the first right after the card, and one at each action that matters,
// on what the viewer sees and why. Only locators that discover printed; a select by its label; one tab.
// The helpers: chapter(title), caption(text), goto(path), click(locator), fill(locator, text), choose(locator, label),
// see(locator), scroll(locator), accept(words), the yes to the app's next question that holds them, pause(ms), and
// end(), which holds the last screen.
export default async (page, demo) => {
  // Entry: where a user starts.
  await demo.chapter('<a title>');
  await demo.caption('<what the viewer sees, and why it matters>');
  await demo.goto('/');

  // Context: what is around them, so the viewer knows where they are.
  await demo.chapter('<a title>');
  await demo.caption('<a caption>');
  await demo.see(page.getByRole('<role>', { name: '<its name>' }));

  // Action: the main thing the demo shows.
  await demo.chapter('<a title>');
  await demo.caption('<a caption>');
  await demo.click(page.getByRole('<role>', { name: '<its name>' }));
  await demo.caption('<what this action does, and why>');
  await demo.fill(page.getByLabel('<its label>'), '<what a user types>');

  // Variation: a second path or feature, such as a setting.
  await demo.chapter('<a title>');
  await demo.caption('<a caption>');

  // Result: the outcome, held at the end.
  await demo.chapter('<a title>');
  await demo.caption('<a caption>');
  await demo.end();
};
