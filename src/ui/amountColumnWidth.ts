import { formatMoney } from '../domain/format/formatMoney';
import { fitColumnWidth } from './fitColumnWidth';
import { measureTextWidth } from './measureTextWidth';
import { rowFont } from './rowFont';

export function amountColumnWidth(amounts: readonly number[]): number {
  return fitColumnWidth(amounts.map((amount) => measureTextWidth(formatMoney(amount), rowFont())));
}
