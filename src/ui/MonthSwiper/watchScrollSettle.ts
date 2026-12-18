import { Debouncer } from '../Debouncer';

const SETTLE_DELAY_MS = 90;

type OnPage = (index: number) => void;
type PageWidth = (element: HTMLElement) => number;

export function watchScrollSettle(
  element: HTMLElement | null,
  onPage: OnPage,
  widthOf: PageWidth = clientWidthOf,
): () => void {
  if (element === null) return () => undefined;
  return listenSettle(element, pageSettler(element, onPage, widthOf));
}

function listenSettle(element: HTMLElement, settle: Debouncer): () => void {
  element.addEventListener('scroll', settle.call, { passive: true });
  return () => {
    settle.cancel();
    element.removeEventListener('scroll', settle.call);
  };
}

function clientWidthOf(element: HTMLElement): number {
  return element.clientWidth;
}

function pageSettler(element: HTMLElement, onPage: OnPage, widthOf: PageWidth): Debouncer {
  return new Debouncer(() => {
    onPage(Math.round(element.scrollLeft / Math.max(1, widthOf(element))));
  }, SETTLE_DELAY_MS);
}
