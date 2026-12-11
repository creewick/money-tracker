import type { Category } from '../../../domain/categories/Category';
import type { FoodFigures } from '../../../domain/food/FoodFigures';
import { CardCellsFoot } from './CardCellsFoot';
import { FoodBreakdown } from './FoodBreakdown';

type Props = { food: FoodFigures; line: string; categories: readonly Category[] };

export function FoodLargeFoot({ food, line, categories }: Props): React.JSX.Element {
  const cells = <FoodBreakdown food={food} categories={categories} />;
  return <CardCellsFoot cells={cells} verdict={line} />;
}
