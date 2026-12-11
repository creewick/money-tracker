import type { FoodLine } from '../../domain/food/FoodLine';

export type FoodListData = { key: string; title: string; lines: readonly FoodLine[]; tint: string };
