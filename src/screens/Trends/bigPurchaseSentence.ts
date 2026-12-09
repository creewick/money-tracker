import type { BigPurchase } from '../../domain/trends/BigPurchase';
import { PERCENT } from './TREND_BAR';
import { bigPurchaseCaption } from './bigPurchaseCaption';

export function bigPurchaseSentence(big: BigPurchase, name: string): string {
  const share = String(Math.round(big.share * PERCENT));
  return `${bigPurchaseCaption(big, name)}. Эта покупка заняла ${share}% расходов месяца.`;
}
