const MONTHS_IN_YEAR = 12;
const MONTH_DIGITS = 2;

export function addMonths(month: string, count: number): string {
  const [year = '0', number = '1'] = month.split('-');
  const index = Number(year) * MONTHS_IN_YEAR + Number(number) - 1 + count;
  const nextYear = Math.floor(index / MONTHS_IN_YEAR);
  return `${String(nextYear)}-${String((index % MONTHS_IN_YEAR) + 1).padStart(MONTH_DIGITS, '0')}`;
}
