import type { IncomeExpenseView } from './IncomeExpenseView';
import { IncomeExpenseHeading } from './IncomeExpenseHeading';
import { IncomeExpenseStats } from './IncomeExpenseStats';

type Props = { view: IncomeExpenseView; month: string };

export function IncomeExpenseBody({ view, month }: Props): React.JSX.Element {
  return (
    <>
      <IncomeExpenseHeading totals={view.totals} month={month} current={view.current} />
      <IncomeExpenseStats view={view} />
    </>
  );
}
