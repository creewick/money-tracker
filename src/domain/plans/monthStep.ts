import { dateParts } from '../dates/dateParts';

const MONTHS_IN_YEAR = 12;

export function monthStep(from: string, month: string): number {
  return monthIndex(`${month}-01`) - monthIndex(from);
}

function monthIndex(date: string): number {
  const { year, month } = dateParts(date);
  return year * MONTHS_IN_YEAR + month;
}
