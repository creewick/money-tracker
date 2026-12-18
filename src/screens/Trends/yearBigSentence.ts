import type { BigPurchase } from '../../domain/trends/BigPurchase';
import { bigPurchaseCaption } from './bigPurchaseCaption';
import { PERCENT } from './TREND_BAR';

export function yearBigSentence(big: BigPurchase, name: string): string {
  const share = `${String(Math.round(big.share * PERCENT))}%`;
  return `${bigPurchaseCaption(big, name)}. Это ${share} расходов за год.`;
}
