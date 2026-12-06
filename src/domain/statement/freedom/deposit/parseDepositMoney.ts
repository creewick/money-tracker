import { roundMoney } from '../../../money/roundMoney';

export function parseDepositMoney(text: string): number {
  return roundMoney(Number.parseFloat(text.replace(/[\s₸]/g, '').replace(',', '.')));
}
