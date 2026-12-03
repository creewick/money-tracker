import { hapticSelection } from '../../telegram/hapticSelection';
import { wheelIndex } from './wheelIndex';

export function createTicker(element: HTMLElement): () => void {
  let last = wheelIndex(element);
  return () => {
    const index = wheelIndex(element);
    if (index !== last) hapticSelection();
    last = index;
  };
}
