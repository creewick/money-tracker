import { roundMoney } from '../../../money/roundMoney';
import type { FreedomRow } from './FreedomRow';
import { DOLLAR, TENGE } from './TENGE';

type Converted = { amount: number; note: string };

export function toTenge(row: FreedomRow, value: number, rate: number | null): Converted | null {
  if (row.currency === TENGE) return { amount: value, note: '' };
  if (row.currency !== DOLLAR || rate === null) return null;
  return { amount: roundMoney(value * rate), note: row.amount };
}
