import type { CSSProperties } from 'react';
import type { FoodSums } from '../../domain/food/FoodSums';
import { foodTotal } from '../../domain/food/foodTotal';
import { linesTotal } from '../../domain/food/linesTotal';
import { amountColumnWidth } from '../../ui/amountColumnWidth';

export function foodAmountWidth(food: FoodSums): CSSProperties {
  const lines = [...food.home, ...food.out].map((line) => line.amount);
  const amounts = [...lines, linesTotal(food.home), linesTotal(food.out), foodTotal(food)];
  return { '--aw': `${String(amountColumnWidth(amounts))}px` };
}
