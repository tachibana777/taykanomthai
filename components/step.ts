// An open window (an item, the basket) is a step of its own in the browser's history:
// the Back button of a phone closes the window, and the visitor stays in the shop.

/** What the step of the page itself holds. Next.js loads the page again when it meets a step without it. */
let page: object = {};

/** Settled while the browser stands on the page itself. Waits while it stands on the step of a window, or is still on its way back from it. */
let onPage: Promise<void> = Promise.resolve();

/** For when the page appears. Returns what to run when it goes away. */
export function startSteps() {
  page = { ...history.state, window: undefined };
  // After a reload the browser still stands on the step of a window that is no longer open
  if (history.state?.window) {
    history.replaceState(page, '');
    history.back();
  }
  history.scrollRestoration = 'auto';
  const back = () => setTimeout(() => (history.scrollRestoration = 'auto')); // later, because the browser reads it right after this event
  window.addEventListener('popstate', back);
  return () => window.removeEventListener('popstate', back);
}

/** Adds the step of a window that has just opened. `close` runs when the visitor goes back. Returns what to run when the window has closed. */
export function windowStep(close: () => void) {
  const id = Date.now();
  let open = true;
  onPage.then(() => {
    if (!open) return;
    history.scrollRestoration = 'manual'; // for the step of the page: going back to it must not scroll it
    history.pushState({ ...page, window: id }, '');
    history.scrollRestoration = 'auto';
    onPage = new Promise((arrived) => {
      const back = () => {
        if (open) close();
        setTimeout(arrived);
      };
      window.addEventListener('popstate', back, { once: true });
    });
  });
  return () => {
    open = false;
    if (history.state?.window === id) history.back(); // closed in another way than with Back: its step goes too
  };
}

/** Runs something on the page itself, once the open window and its step are gone. */
export function afterWindow(run: () => void) {
  onPage.then(run);
}
