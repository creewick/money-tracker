import { moveCategory } from '../../domain/categories/moveCategory';
import type { IdMove } from '../../domain/ordering/IdMove';
import { updateCategorySettings } from '../../state/updateCategorySettings';

export function moveBrowsedCategory(move: IdMove): void {
  updateCategorySettings((settings) => moveCategory(settings, move));
}
