import { formatMoney } from '../../domain/format/formatMoney';
import { formatSignedAmount } from '../../domain/format/formatSignedAmount';
import { NBSP } from '../../domain/format/NBSP';

const BETWEEN_OWN = '⇄';

export function operationAmountText(amount: number, internal: boolean): string {
  if (internal) return `${BETWEEN_OWN} ${formatMoney(Math.abs(amount))}`;
  return `${formatSignedAmount(amount)}${NBSP}₸`;
}
