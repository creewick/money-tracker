import { plural } from '../format/plural';
import { formatMonthsValue } from './formatMonthsValue';
import { roundToTenth } from './roundToTenth';

const MONTHS_IN_YEAR = 12;
const YEAR_FORMS = ['год', 'года', 'лет'] as const;

export function coverageDuration(months: number): { value: string; unit: string } {
  if (months < MONTHS_IN_YEAR) return { value: formatMonthsValue(months), unit: 'мес.' };
  const years = roundToTenth(months / MONTHS_IN_YEAR);
  const unit = plural(Math.floor(years), YEAR_FORMS);
  return { value: formatMonthsValue(years), unit };
}
