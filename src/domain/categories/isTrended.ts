import type { Category } from './Category';
import { canShowInTrends } from './canShowInTrends';
import { isShownInTrends } from './isShownInTrends';

export function isTrended(category: Pick<Category, 'id' | 'showInTrends'>): boolean {
  return canShowInTrends(category) && isShownInTrends(category);
}
