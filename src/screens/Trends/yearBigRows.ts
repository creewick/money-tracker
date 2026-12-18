import type { BigPurchase } from '../../domain/trends/BigPurchase';
import { bigPurchaseRow } from './bigPurchaseRow';
import { PURCHASE_LABEL } from './TREND_TEXTS';
import type { TrendRowData } from './TrendRowData';

export function yearBigRows({ purchase, share }: BigPurchase, year: string): TrendRowData[] {
  const { amount } = purchase;
  const whole = { key: 'year', amount: amount / share, label: year, share: 1, current: false };
  const own = { key: 'purchase', amount, label: PURCHASE_LABEL, share, current: true };
  return [bigPurchaseRow(own), bigPurchaseRow(whole)];
}
