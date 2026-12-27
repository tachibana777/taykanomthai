// An open window (an item, the basket) is a step of its own in the browser's history:
// the Back button of a phone closes the window, and the visitor stays in the shop.

/** What Next.js keeps in the step of the page. It needs it in every step, to show the right page when the visitor comes back. */
let page: object = {};

/** Settled while the browser stands on the page itself. Waits while it stands on the step of a window, or is still on its way back from it. */
let onPage: Promise<void> = Promise.resolve();

/** Settles when the browser has gone back a step. */
const goneBack = (then?: () => void) =>
  new Promise<void>((settle) => {
    const back = () => {
      then?.();
      setTimeout(settle);
    };
    window.addEventListener('popstate', back, { once: true });
  });

/** For when the page appears. Returns what to run when it goes away. */
export function startSteps() {
  page = { ...history.state, window: undefined };
  // After a reload the browser still stands on the step of a window that is no longer open
  if (history.state?.window) {
    history.replaceState(page, '');
    onPage = goneBack();
    history.back();
  }
  history.scrollRestoration = 'auto';
  // Runs after every move in the history. Later, because the browser reads the setting right after the event.
  const moved = () =>
    setTimeout(() => {
      history.scrollRestoration = 'auto';
      if (!history.state) history.replaceState(page, ''); // the browser made this step itself, for a link to a section (#menu)
    });
  window.addEventListener('popstate', moved);
  return () => window.removeEventListener('popstate', moved);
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
    onPage = goneBack(() => {
      if (open) close();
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
