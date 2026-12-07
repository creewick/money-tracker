import type { UnkeyedOperation } from '../../UnkeyedOperation';
import { classifyFreedomOperation } from './classifyFreedomOperation';
import { FREEDOM_CARD_PATTERNS } from './FREEDOM_CARD_PATTERNS';
import type { FreedomRow } from './FreedomRow';
import { parseFreedomAmount } from './parseFreedomAmount';
import { parseLongDate } from '../parseLongDate';
import { toTenge } from './toTenge';

type Money = { amount: number; note: string };

export function toFreedomOperation(row: FreedomRow, rate: number | null): UnkeyedOperation[] {
  const [, sign, digits] = FREEDOM_CARD_PATTERNS.amount.exec(row.amount) ?? [];
  if (sign === undefined || digits === undefined) return [];
  const money = toTenge(row, parseFreedomAmount(sign, digits), rate);
  return money === null ? [] : [describedOperation(row, money)];
}

function describedOperation(row: FreedomRow, money: Money): UnkeyedOperation {
  const type = classifyFreedomOperation({ ...row, amount: money.amount });
  return { date: parseLongDate(row.date), type, merchant: merchantOf(row.details), ...money };
}

function merchantOf(details: string): string {
  const withoutRefund = details.replace(FREEDOM_CARD_PATTERNS.refundPrefix, '').trim();
  return withoutRefund === '' ? details : withoutRefund;
}
