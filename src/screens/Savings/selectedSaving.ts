import { formatMonthName } from '../../domain/format/formatMonthName';
import { pageSavings } from './pageSavings';
import type { SavingPick } from './SavingPick';
import type { SavingsViewProps } from './SavingsViewProps';

const HALF = 0.5;

function savingLabel(month: string, isForecast: boolean): string {
  return isForecast ? `${formatMonthName(month)}, прогноз` : formatMonthName(month);
}

export function selectedSaving(view: SavingsViewProps): SavingPick | null {
  const { months, ends, forecast } = pageSavings(view, view.page);
  const index = view.selected ?? -1;
  const month = months[index];
  const amount = ends[index] ?? forecast[index];
  if (month === undefined || amount === undefined || amount === null) return null;
  const label = savingLabel(month, ends[index] === null);
  return { label, amount, share: (index + HALF) / months.length };
}
