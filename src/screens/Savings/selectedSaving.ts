import { formatMonthName } from '../../domain/format/formatMonthName';
import { pageSavings } from './pageSavings';
import type { SavingPick } from './SavingPick';
import type { SavingsViewProps } from './SavingsViewProps';

const HALF = 0.5;

export function selectedSaving(view: SavingsViewProps): SavingPick | null {
  const { months, ends } = pageSavings(view, view.page);
  const index = view.selected ?? -1;
  const month = months[index];
  const amount = ends[index];
  if (month === undefined || amount === undefined || amount === null) return null;
  return { label: formatMonthName(month), amount, share: (index + HALF) / months.length };
}
