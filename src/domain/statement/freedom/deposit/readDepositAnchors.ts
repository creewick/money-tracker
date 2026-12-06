import type { TextLine } from '../../TextLine';
import { parseLongDate } from '../parseLongDate';
import { FREEDOM_DEPOSIT_PATTERNS } from './FREEDOM_DEPOSIT_PATTERNS';
import { parseDepositMoney } from './parseDepositMoney';

type Anchor = { page: number; y: number; date: string; amount: number };

export function readDepositAnchors(lines: readonly TextLine[]): Anchor[] {
  return lines.flatMap(toAnchor);
}

function toAnchor({ page, y, items }: TextLine): Anchor[] {
  const date = items.find((item) => FREEDOM_DEPOSIT_PATTERNS.rowDate.test(item.text.trim()));
  const sum = items.findLast((item) => FREEDOM_DEPOSIT_PATTERNS.amount.test(item.text.trim()));
  if (date === undefined || sum === undefined) return [];
  const amount = parseDepositMoney(sum.text);
  return [{ page, y, date: parseLongDate(date.text.trim()), amount }];
}
