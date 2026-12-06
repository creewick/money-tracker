import { dateParts } from '../../../domain/dates/dateParts';
import { foodPerDay } from '../../../domain/food/foodPerDay';
import type { FoodFigures } from '../../../domain/food/FoodFigures';
import { formatAmount } from '../../../domain/format/formatAmount';
import { NBSP } from '../../../domain/format/NBSP';
import { ValueWithCaption } from '../../../ui/GlassCard/ValueWithCaption';

type Props = { food: FoodFigures; today: string };

export function FoodValue({ food, today }: Props): React.JSX.Element {
  const perDay = formatAmount(foodPerDay(food.total, dateParts(today).day));
  return (
    <ValueWithCaption
      value={formatAmount(food.total)}
      unit="₸"
      caption={`${perDay}${NBSP}₸ в${NBSP}день`}
    />
  );
}
