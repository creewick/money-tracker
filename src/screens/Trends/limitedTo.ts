import type { PeriodSearchChip } from '../../domain/search/PeriodSearchChip';
import type { Trend } from '../../domain/trends/Trend';

export function limitedTo(chip: PeriodSearchChip, { counted }: Trend): PeriodSearchChip {
  return counted === undefined ? chip : { ...chip, records: counted };
}
