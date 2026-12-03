import type { DateQuery } from './DateQuery';

export function matchesDateQuery(date: string, { month, day, year }: DateQuery): boolean {
  const [y, m, d] = date.split('-').map(Number);
  return m === month && matchesOptional(d, day) && matchesOptional(y, year);
}

function matchesOptional(actual: number | undefined, wanted: number | null): boolean {
  return wanted === null || actual === wanted;
}
