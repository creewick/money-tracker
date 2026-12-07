import { MonthSwiper } from '../../ui/MonthSwiper/MonthSwiper';
import type { IncomeExpenseData } from '../IncomeExpense/IncomeExpenseData';
import { foodColorsOf } from '../../ui/foodColorsOf';
import { FoodHero } from './FoodHero';
import { foodViewOf } from './foodViewOf';

type Props = { data: IncomeExpenseData; month: string; onMonth: (month: string) => void };

export function FoodSwiper({ data, month, onMonth }: Props): React.JSX.Element {
  const colors = foodColorsOf(data.input.categories);
  const hero = (page: string): React.JSX.Element => (
    <FoodHero food={foodViewOf(data, page).food} colors={colors} />
  );
  return (
    <MonthSwiper months={data.months} selected={month} onSelect={onMonth} page={hero} fullHeight />
  );
}
