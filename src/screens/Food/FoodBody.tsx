import { formatMonthName } from '../../domain/format/formatMonthName';
import { foodVerdict } from '../../domain/food/foodVerdict';
import type { IncomeExpenseData } from '../IncomeExpense/IncomeExpenseData';
import { FoodHeading } from './FoodHeading';
import { FoodStats } from './FoodStats';
import { foodViewOf } from './foodViewOf';

type Props = { data: IncomeExpenseData; month: string };

export function FoodBody({ data, month }: Props): React.JSX.Element {
  const view = foodViewOf(data, month);
  const stats = <FoodStats view={view} month={month} categories={data.input.categories} />;
  return (
    <>
      <FoodHeading verdict={foodVerdict(view.food)} label={formatMonthName(month)} />
      {view.food.share === null ? null : stats}
    </>
  );
}
