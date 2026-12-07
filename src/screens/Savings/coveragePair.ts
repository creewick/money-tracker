import { formatAmount } from '../../domain/format/formatAmount';
import { coverageDuration } from '../../domain/savings/coverageDuration';
import type { ColumnItem } from '../../ui/Columns/ColumnItem';

const OUTLAY_UNIT = '₸';
const COVERAGE_LABEL = 'Хватит на';

type Kind = Pick<ColumnItem, 'key' | 'label' | 'tint'>;

export function coveragePair(kind: Kind, outlay: number, months: number | null): ColumnItem[] {
  if (months === null) return [];
  const spent = { ...kind, value: formatAmount(outlay), unit: OUTLAY_UNIT };
  const lasts = { ...kind, key: `${kind.key}-months`, label: COVERAGE_LABEL };
  return [spent, { ...lasts, ...coverageDuration(months) }];
}
