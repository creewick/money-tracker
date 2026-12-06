import { MonthSwiper } from '../../ui/MonthSwiper/MonthSwiper';
import type { IncomeExpenseData } from './IncomeExpenseData';
import { IncomeExpenseHero } from './IncomeExpenseHero';
import { incomeExpenseViewOf } from './incomeExpenseViewOf';

type Props = { data: IncomeExpenseData; month: string; onMonth: (month: string) => void };

export function IncomeExpenseSwiper({ data, month, onMonth }: Props): React.JSX.Element {
  const hero = (page: string): React.JSX.Element => (
    <IncomeExpenseHero view={incomeExpenseViewOf(data, page)} />
  );
  return (
    <MonthSwiper months={data.months} selected={month} onSelect={onMonth} page={hero} fullHeight />
  );
}
