import { formatMonthName } from '../../domain/format/formatMonthName';
import { pageSavings } from './pageSavings';
import type { SavingPick } from './SavingPick';
import type { SavingsViewProps } from './SavingsViewProps';

const HALF = 0.5;
const FORECAST_PREFIX = 'Прогноз, ';

type Value = { amount: number; forecast: boolean };

function valueAt(
  ends: readonly (number | null)[],
  ahead: readonly (number | null)[],
  index: number,
): Value | null {
  const fact = ends[index] ?? null;
  if (fact !== null) return { amount: fact, forecast: false };
  const next = ahead[index] ?? null;
  return next === null ? null : { amount: next, forecast: true };
}

export function selectedSaving(view: SavingsViewProps): SavingPick | null {
  const { months, ends, ahead } = pageSavings(view, view.page);
  const index = view.selected ?? -1;
  const month = months[index];
  const value = valueAt(ends, ahead, index);
  if (month === undefined || value === null) return null;
  const label = `${value.forecast ? FORECAST_PREFIX : ''}${formatMonthName(month)}`;
  return { label, amount: value.amount, share: (index + HALF) / months.length };
}
