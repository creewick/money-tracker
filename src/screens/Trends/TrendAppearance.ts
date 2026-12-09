import type { Category } from '../../domain/categories/Category';

export type TrendAppearance = Pick<Category, 'name' | 'color' | 'icon'>;
