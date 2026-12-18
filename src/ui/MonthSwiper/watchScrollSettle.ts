import { Debouncer } from '../Debouncer';

const SETTLE_DELAY_MS = 90;

type OnPage = (index: number) => void;
type PageIndex = (element: HTMLElement) => number;

export function watchScrollSettle(
  element: HTMLElement | null,
  onPage: OnPage,
  indexOf: PageIndex = roundedPageIndex,
): () => void {
  if (element === null) return () => undefined;
  return listenSettle(element, pageSettler(element, onPage, indexOf));
}

function listenSettle(element: HTMLElement, settle: Debouncer): () => void {
  element.addEventListener('scroll', settle.call, { passive: true });
  return () => {
    settle.cancel();
    element.removeEventListener('scroll', settle.call);
  };
}

function roundedPageIndex(element: HTMLElement): number {
  return Math.round(element.scrollLeft / Math.max(1, element.clientWidth));
}

function pageSettler(element: HTMLElement, onPage: OnPage, indexOf: PageIndex): Debouncer {
  return new Debouncer(() => {
    onPage(indexOf(element));
  }, SETTLE_DELAY_MS);
}
