import type { Category } from './Category';

export function isShownInTrends({ showInTrends }: Pick<Category, 'showInTrends'>): boolean {
  return showInTrends !== false;
}
