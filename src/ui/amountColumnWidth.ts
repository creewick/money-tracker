import { formatMoney } from '../domain/format/formatMoney';
import { measureTextWidth } from './measureTextWidth';

const MIN_COLUMN_WIDTH = 48;
const BREATHING = 1.05;
const ROW_FONT = '400 17px -apple-system, system-ui, sans-serif';

export function amountColumnWidth(amounts: readonly number[]): number {
  const widths = amounts.map((amount) => measureTextWidth(formatMoney(amount), ROW_FONT));
  return Math.ceil(Math.max(MIN_COLUMN_WIDTH, ...widths) * BREATHING) + 2;
}
