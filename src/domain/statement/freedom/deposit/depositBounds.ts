import { StatementError } from '../../StatementError';
import { FREEDOM_DEPOSIT_PATTERNS } from './FREEDOM_DEPOSIT_PATTERNS';
import { parseDepositMoney } from './parseDepositMoney';

type Bounds = { opening: number; closing: number };

export function depositBounds(text: string): Bounds {
  const [, opening] = FREEDOM_DEPOSIT_PATTERNS.opening.exec(text) ?? [];
  const [, closing] = FREEDOM_DEPOSIT_PATTERNS.closing.exec(text) ?? [];
  if (opening === undefined || closing === undefined) {
    throw new StatementError('Не нашёл остаток депозита');
  }
  return { opening: parseDepositMoney(opening), closing: parseDepositMoney(closing) };
}
