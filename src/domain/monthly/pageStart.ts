import { dateParts } from '../dates/dateParts';

const MONTH_DIGITS = 2;

export function pageStart(month: string, size: number): string {
  const { year, month: number } = dateParts(`${month}-01`);
  const start = Math.floor((number - 1) / size) * size + 1;
  return `${String(year)}-${String(start).padStart(MONTH_DIGITS, '0')}`;
}
