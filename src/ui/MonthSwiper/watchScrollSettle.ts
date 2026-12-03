import { Debouncer } from '../Debouncer';

const SETTLE_DELAY_MS = 90;

type OnPage = (index: number) => void;

export function watchScrollSettle(element: HTMLElement | null, onPage: OnPage): () => void {
  if (element === null) return () => undefined;
  const settle = pageSettler(element, onPage);
  element.addEventListener('scroll', settle.call, { passive: true });
  return () => {
    settle.cancel();
    element.removeEventListener('scroll', settle.call);
  };
}

function pageIndex(element: HTMLElement): number {
  return Math.round(element.scrollLeft / Math.max(1, element.clientWidth));
}

function pageSettler(element: HTMLElement, onPage: OnPage): Debouncer {
  return new Debouncer(() => {
    onPage(pageIndex(element));
  }, SETTLE_DELAY_MS);
}
