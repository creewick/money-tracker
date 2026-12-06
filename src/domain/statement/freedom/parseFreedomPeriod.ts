import { StatementError } from '../StatementError';
import type { StatementPeriod } from '../StatementPeriod';
import { FREEDOM_PATTERNS } from './FREEDOM_PATTERNS';
import { parseLongDate } from './parseLongDate';

export function parseFreedomPeriod(text: string): StatementPeriod {
  const [, from, to] = FREEDOM_PATTERNS.period.exec(text) ?? [];
  if (from === undefined || to === undefined) throw new StatementError('Не нашёл период выписки');
  return { from: parseLongDate(from), to: parseLongDate(to) };
}
