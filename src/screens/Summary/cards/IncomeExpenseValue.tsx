import { formatSignedAmount } from '../../../domain/format/formatSignedAmount';
import type { MonthTotals } from '../../../domain/summary/MonthTotals';
import { ColumnRows } from '../../../ui/Columns/ColumnRows';
import { CardValue } from '../../../ui/GlassCard/CardValue';
import { totalsColumns } from './totalsColumns';

export function IncomeExpenseValue({ totals }: { totals: MonthTotals }): React.JSX.Element {
  return (
    <>
      <CardValue unit="₸">{formatSignedAmount(totals.income - totals.expenses)}</CardValue>
      <ColumnRows items={totalsColumns(totals)} />
    </>
  );
}
