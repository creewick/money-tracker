import type { DateQuery } from './DateQuery';
import { MONTH_STEMS } from './MONTH_STEMS';

const NUMERIC = /^(\d{1,2})\.(\d{1,2})(?:\.(\d{2}|\d{4}))?$/;
const DAY_AT_END = /(\d{1,2})\s*$/;
const YEAR_AFTER = /^\S*\s+(\d{4}|\d{2})\b/;
const CENTURY = 2000;
const SHORT_YEAR = 2;

export function parseDateQuery(text: string): DateQuery | null {
  const query = text.trim().toLowerCase();
  const numeric = NUMERIC.exec(query);
  if (numeric !== null) return toQuery(numeric[2], numeric[1], numeric[3]);
  return parseWords(query);
}

function parseWords(query: string): DateQuery | null {
  const month = MONTH_STEMS.findIndex((stem) => stem.test(query));
  const at = MONTH_STEMS[month]?.exec(query)?.index;
  if (at === undefined) return null;
  const day = DAY_AT_END.exec(query.slice(0, at))?.[1];
  return toQuery(String(month + 1), day, YEAR_AFTER.exec(query.slice(at))?.[1]);
}

type Parts = [month: string | undefined, day: string | undefined, year: string | undefined];

function toQuery(...[month, day, year]: Parts): DateQuery {
  const dayNumber = day === undefined ? null : Number(day);
  return { month: Number(month), day: dayNumber, year: fullYear(year) };
}

function fullYear(year: string | undefined): number | null {
  if (year === undefined) return null;
  return Number(year) + (year.length === SHORT_YEAR ? CENTURY : 0);
}
