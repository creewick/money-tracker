import type { Category } from './Category';

export type CategoryEdit = Partial<
  Pick<Category, 'name' | 'color' | 'icon' | 'required' | 'showInTrends'>
>;
