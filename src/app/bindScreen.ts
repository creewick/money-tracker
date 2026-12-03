import type { Screen } from './Screen';

export function bindScreen(open: (screen: Screen) => void, screen: Screen): () => void {
  return () => {
    open(screen);
  };
}
