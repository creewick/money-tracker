import type { Category } from '../../domain/categories/Category';
import type { FoodLine } from '../../domain/food/FoodLine';

export type FoodRowData = { line: FoodLine; category: Category };
