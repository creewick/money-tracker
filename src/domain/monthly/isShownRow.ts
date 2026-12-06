import type { CategoryMonthRow } from './CategoryMonthRow';

const MIN_SHOWN = 1;

export function isShownRow({ now, average }: CategoryMonthRow): boolean {
  return now >= MIN_SHOWN || (average ?? 0) >= MIN_SHOWN;
}
