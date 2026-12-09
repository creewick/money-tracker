import { ADD_SLOT } from './ADD_SLOT';
import { EXPAND_SLOT } from './EXPAND_SLOT';

type Handlers = { onExpand: () => void; onAdd: (() => void) | undefined; pick: () => void };

export function slotClick(id: string, { onExpand, onAdd, pick }: Handlers): () => void {
  if (id === EXPAND_SLOT) return onExpand;
  return id === ADD_SLOT && onAdd !== undefined ? onAdd : pick;
}
