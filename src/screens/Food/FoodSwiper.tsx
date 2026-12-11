import { MonthSwiper } from '../../ui/MonthSwiper/MonthSwiper';
import type { IncomeExpenseData } from '../IncomeExpense/IncomeExpenseData';
import { foodColorsOf } from '../../ui/foodColorsOf';
import { FoodHero } from './FoodHero';
import { foodViewOf } from './foodViewOf';

type Props = { data: IncomeExpenseData; month: string; onMonth: (month: string) => void };

export function FoodSwiper({ data, month, onMonth }: Props): React.JSX.Element {
  const hero = (page: string): React.JSX.Element => {
    return <FoodHero food={foodViewOf(data, page).food} colors={foodColorsOf()} />;
  };
  return (
    <MonthSwiper months={data.months} selected={month} onSelect={onMonth} page={hero} fullHeight />
  );
}
