import { weekdayIndex } from '../dates/weekdayIndex';
import { KZ_HOLIDAYS } from './KZ_HOLIDAYS';

const SATURDAY = 5;
const YEAR_PREFIX = 'YYYY-'.length;

export function isDayOff(date: string): boolean {
  return weekdayIndex(date) >= SATURDAY || KZ_HOLIDAYS.has(date.slice(YEAR_PREFIX));
}
