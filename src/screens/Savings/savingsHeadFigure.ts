import { formatAmount } from '../../domain/format/formatAmount';
import { formatDayMonth } from '../../domain/format/formatDayMonth';
import { latestSaving } from '../../domain/savings/latestSaving';
import { monthEndOrToday } from '../../domain/savings/monthEndOrToday';
import { pageSavings } from './pageSavings';
import type { SavingsViewProps } from './SavingsViewProps';

const NO_VALUE = '—';
const TITLE = 'Накопления';

export function savingsHeadFigure(view: SavingsViewProps): { label: string; value: string } {
  const { months, ends } = pageSavings(view, view.page);
  const latest = latestSaving(months, ends);
  if (latest === null) return { label: TITLE, value: NO_VALUE };
  const date = formatDayMonth(monthEndOrToday(latest.month, view.input.today));
  return { label: `${TITLE} на ${date}`, value: formatAmount(latest.value) };
}
