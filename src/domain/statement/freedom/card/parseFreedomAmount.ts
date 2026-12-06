import { roundMoney } from '../../../money/roundMoney';

export function parseFreedomAmount(sign: string, digits: string): number {
  const value = Number.parseFloat(digits.replace(/,/g, ''));
  return roundMoney(sign === '-' ? -value : value);
}
