import { monthOf } from '../../../domain/dates/monthOf';
import { foodMonth } from '../../../domain/food/foodMonth';
import type { FoodFigures } from '../../../domain/food/FoodFigures';
import { budgetCardOperations } from '../../../domain/summary/budgetCardOperations';
import type { SummaryInput } from './SummaryInput';

export function foodOf({ ledger, categories, foodSettings, today }: SummaryInput): FoodFigures {
  const operations = budgetCardOperations(ledger);
  return foodMonth({ operations, categories, settings: foodSettings }, monthOf(today));
}
