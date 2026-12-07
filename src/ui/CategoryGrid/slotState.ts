import type { CategoryGridProps } from './CategoryGridProps';
import { EXPAND_SLOT } from './EXPAND_SLOT';

type State = { 'aria-label': string; 'aria-pressed'?: boolean };

export function slotState(id: string, grid: CategoryGridProps): State {
  if (id === EXPAND_SLOT) return { 'aria-label': 'Все категории' };
  return { 'aria-label': grid.label(id), 'aria-pressed': id === grid.selected };
}
