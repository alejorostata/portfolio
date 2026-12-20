import { flushSync } from 'react-dom';

/** Runs a state update without letting `element` move on screen, so closing something above it doesn't push it out of view. */
export function keepInPlace(element: HTMLElement, update: () => void) {
  const before = element.getBoundingClientRect().top;
  flushSync(update);
  window.scrollBy({ top: element.getBoundingClientRect().top - before, behavior: 'instant' });
}
