import type { BalanceChartData } from '../../charts/BalanceChartData';
import { balanceMarks } from '../../domain/balance/balanceMarks';
import { savingsPagePeriod } from '../../domain/savings/savingsPagePeriod';
import { savingsPagePoints } from '../../domain/savings/savingsPagePoints';
import type { SavingsViewProps } from './SavingsViewProps';

export function savingsChartData(view: SavingsViewProps, from: string): BalanceChartData {
  const { basis, span } = view;
  const period = savingsPagePeriod(from, span);
  const points = savingsPagePoints(basis, period, span);
  const selected = from === view.page ? view.selected : null;
  return { points, marks: balanceMarks(period, span), period, last: basis.today, selected };
}
