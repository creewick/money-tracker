import type { ArrangedCard } from '../ArrangedCard';
import { finishEditing } from './finishEditing';

export function useFinishEditing(entries: readonly ArrangedCard[], hide: () => void): () => void {
  return () => {
    hide();
    finishEditing(entries.map(({ id }) => id));
  };
}
