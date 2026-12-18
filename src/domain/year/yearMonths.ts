import { YEAR_MONTHS } from './YEAR_MONTHS';

export function yearMonths(year: string): string[] {
  return Array.from({ length: YEAR_MONTHS }, (_, i) => `${year}-${String(i + 1).padStart(2, '0')}`);
}
