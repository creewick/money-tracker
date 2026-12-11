import type { MonthTotals } from '../../../domain/summary/MonthTotals';
import { ColumnRows } from '../../../ui/Columns/ColumnRows';
import { IncomeExpenseNet } from './IncomeExpenseNet';
import { totalsColumns } from './totalsColumns';

export function IncomeExpenseValue({ totals }: { totals: MonthTotals }): React.JSX.Element {
  return (
    <>
      <IncomeExpenseNet totals={totals} />
      <ColumnRows items={totalsColumns(totals)} />
    </>
  );
}
