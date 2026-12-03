import { roundMoney } from '../../money/roundMoney';

export function parseAmount(sign: string, digits: string): number {
  const value = Number.parseFloat(digits.replace(/\s/g, '').replace(',', '.'));
  return roundMoney(sign === '-' ? -value : value);
}
