import { formatAmount } from '../../domain/format/formatAmount';
import { formatDayMonth } from '../../domain/format/formatDayMonth';
import { headlineDate } from '../../domain/balance/headlineDate';
import { savingsPagePeriod } from '../../domain/savings/savingsPagePeriod';
import { savingsPointOn } from '../../domain/savings/savingsPointOn';
import type { SavingsViewProps } from './SavingsViewProps';

const NO_VALUE = '—';
const TITLE = 'Накопления';

export function savingsHeadFigure(view: SavingsViewProps): { label: string; value: string } {
  const period = savingsPagePeriod(view.page, view.span);
  const point = savingsPointOn(view.basis, headlineDate(period, view.basis.today));
  if (point === null) return { label: TITLE, value: NO_VALUE };
  const prefix = point.forecast ? 'Прогноз' : TITLE;
  const label = `${prefix} на ${formatDayMonth(point.date)}`;
  return { label, value: `${point.forecast ? '≈ ' : ''}${formatAmount(point.value)}` };
}
