import { formatAmount } from '../../domain/format/formatAmount';
import { formatDayMonth } from '../../domain/format/formatDayMonth';
import { lastDayOfMonth } from '../../domain/dates/lastDayOfMonth';
import { latestSaving } from '../../domain/savings/latestSaving';
import { monthEndOrToday } from '../../domain/savings/monthEndOrToday';
import { pageSavings } from './pageSavings';
import type { SavingsViewProps } from './SavingsViewProps';

const NO_VALUE = '—';
const TITLE = 'Накопления';
const FORECAST_TITLE = 'Прогноз';

type Figure = { label: string; value: string };

function forecastFigure(months: readonly string[], ahead: readonly (number | null)[]): Figure {
  const latest = latestSaving(months, ahead);
  if (latest === null) return { label: TITLE, value: NO_VALUE };
  const date = formatDayMonth(lastDayOfMonth(latest.month));
  return { label: `${FORECAST_TITLE} на ${date}`, value: formatAmount(latest.value) };
}

export function savingsHeadFigure(view: SavingsViewProps): Figure {
  const { months, ends, ahead } = pageSavings(view, view.page);
  const latest = latestSaving(months, ends);
  if (latest === null) return forecastFigure(months, ahead);
  const date = formatDayMonth(monthEndOrToday(latest.month, view.input.today));
  return { label: `${TITLE} на ${date}`, value: formatAmount(latest.value) };
}
