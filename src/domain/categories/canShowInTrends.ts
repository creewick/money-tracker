import { UNSORTED_CATEGORY_IDS } from '../periods/UNSORTED_CATEGORY_IDS';
import type { Category } from './Category';

export function canShowInTrends({ id }: Pick<Category, 'id'>): boolean {
  return !UNSORTED_CATEGORY_IDS.has(id);
}
