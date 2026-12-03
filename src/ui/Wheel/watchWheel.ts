import { Debouncer } from '../Debouncer';
import { createTicker } from './createTicker';
import { wheelIndex } from './wheelIndex';

const SETTLE_DELAY_MS = 120;

type OnIndex = (index: number) => void;

export function watchWheel(element: HTMLElement | null, onIndex: OnIndex): () => void {
  if (element === null) return () => undefined;
  const settle = settler(element, onIndex);
  const onScroll = scrollHandler(createTicker(element), settle);
  element.addEventListener('scroll', onScroll, { passive: true });
  return () => {
    settle.cancel();
    element.removeEventListener('scroll', onScroll);
  };
}

function scrollHandler(tick: () => void, settle: Debouncer): () => void {
  return () => {
    tick();
    settle.call();
  };
}

function settler(element: HTMLElement, onIndex: OnIndex): Debouncer {
  return new Debouncer(() => {
    onIndex(wheelIndex(element));
  }, SETTLE_DELAY_MS);
}
