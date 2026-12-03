import { MONTHS_NOMINATIVE } from './MONTHS_NOMINATIVE';

export function formatMonthName(month: string): string {
  const [, number = '1'] = month.split('-');
  return MONTHS_NOMINATIVE[Number(number) - 1] ?? month;
}
