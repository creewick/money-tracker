import type { BigPurchase } from '../../domain/trends/BigPurchase';
import { bigPurchaseRow } from './bigPurchaseRow';
import { monthLabel } from './monthLabel';
import { PURCHASE_LABEL } from './TREND_TEXTS';
import type { TrendRowData } from './TrendRowData';

export function bigPurchaseRows({ purchase, share }: BigPurchase): TrendRowData[] {
  const { amount, month } = purchase;
  const whole = { key: 'month', amount: amount / share, label: monthLabel(month) };
  return [
    bigPurchaseRow({ key: 'purchase', amount, label: PURCHASE_LABEL, share, current: true }),
    bigPurchaseRow({ ...whole, share: 1, current: false }),
  ];
}
