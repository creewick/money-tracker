import type { TextLine } from '../../TextLine';
import type { DollarSample } from './DollarSample';
import { FREEDOM_CARD_PATTERNS } from './FREEDOM_CARD_PATTERNS';
import type { FreedomRow } from './FreedomRow';
import { parseFreedomAmount } from './parseFreedomAmount';
import { readFreedomRows } from './readFreedomRows';
import { DOLLAR, TENGE } from './TENGE';

export function sampleDollarRate(lines: readonly TextLine[]): DollarSample | null {
  const text = lines.map((line) => line.text).join('\n');
  const [, total] = FREEDOM_CARD_PATTERNS.purchaseTotal.exec(text) ?? [];
  const rows = readFreedomRows(lines).filter((row) => row.operation === 'Покупка');
  const dollars = sumOf(rows, DOLLAR);
  if (total === undefined || dollars === 0) return null;
  const rest = Number(total.replace(/,/g, '')) - sumOf(rows, TENGE);
  return { rate: rest / dollars, dollars: Math.abs(dollars) };
}

function sumOf(rows: readonly FreedomRow[], currency: string): number {
  return rows.filter((row) => row.currency === currency).reduce(addAmount, 0);
}

function addAmount(sum: number, row: FreedomRow): number {
  const [, sign = '', digits = '0'] = FREEDOM_CARD_PATTERNS.amount.exec(row.amount) ?? [];
  return sum + parseFreedomAmount(sign, digits);
}
