import { formatSignedAmount } from '../../../domain/format/formatSignedAmount';
import type { MonthTotals } from '../../../domain/summary/MonthTotals';
import { CardValue } from '../../../ui/GlassCard/CardValue';

export function IncomeExpenseNet({ totals }: { totals: MonthTotals }): React.JSX.Element {
  return <CardValue unit="₸">{formatSignedAmount(totals.income - totals.expenses)}</CardValue>;
}
