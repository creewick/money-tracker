import type { UnkeyedOperation } from '../../UnkeyedOperation';
import { classifyFreedomOperation } from './classifyFreedomOperation';
import { FREEDOM_CARD_PATTERNS } from './FREEDOM_CARD_PATTERNS';
import type { FreedomRow } from './FreedomRow';
import { parseFreedomAmount } from './parseFreedomAmount';
import { parseLongDate } from '../parseLongDate';
import { TENGE } from './TENGE';

export function toFreedomOperation(row: FreedomRow): UnkeyedOperation[] {
  const [, sign, digits] = FREEDOM_CARD_PATTERNS.amount.exec(row.amount) ?? [];
  if (row.currency !== TENGE || sign === undefined || digits === undefined) return [];
  const amount = parseFreedomAmount(sign, digits);
  const type = classifyFreedomOperation({ operation: row.operation, details: row.details, amount });
  const merchant = merchantOf(row.details);
  return [{ date: parseLongDate(row.date), amount, type, merchant, note: '' }];
}

function merchantOf(details: string): string {
  const withoutRefund = details.replace(FREEDOM_CARD_PATTERNS.refundPrefix, '').trim();
  return withoutRefund === '' ? details : withoutRefund;
}
