import { parseShortDate } from './parseShortDate';
import { KASPI_PATTERNS } from './KASPI_PATTERNS';
import { StatementError } from '../StatementError';
import type { StatementPeriod } from '../StatementPeriod';

export function parsePeriod(text: string): StatementPeriod {
  const match = KASPI_PATTERNS.period.exec(text);
  const [, from, to] = match ?? [];
  if (from === undefined || to === undefined) throw new StatementError('Не нашёл период выписки');
  return { from: parseShortDate(from), to: parseShortDate(to) };
}
