import { NBSP } from './NBSP';

const WHOLE = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 });

export function formatMoney(value: number): string {
  return `${WHOLE.format(Math.round(value))}${NBSP}₸`;
}
