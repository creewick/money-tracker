import type { CategoryGridProps } from './CategoryGridProps';
import { ADD_SLOT } from './ADD_SLOT';
import { EXPAND_SLOT } from './EXPAND_SLOT';
import { isChosen } from './isChosen';

type State = { 'aria-label': string; 'aria-pressed'?: boolean };

export function slotState(id: string, grid: CategoryGridProps): State {
  if (id === ADD_SLOT) return { 'aria-label': 'Добавить категорию' };
  if (id === EXPAND_SLOT) return { 'aria-label': 'Все категории' };
  return { 'aria-label': grid.label(id), 'aria-pressed': isChosen(grid, id) };
}
