import { dateParts } from '../dates/dateParts';

const MONTHS_IN_YEAR = 12;

function monthIndex(month: string): number {
  const { year, month: number } = dateParts(`${month}-01`);
  return year * MONTHS_IN_YEAR + number;
}

export function monthsAfter(from: string, to: string): number {
  return monthIndex(to) - monthIndex(from);
}
