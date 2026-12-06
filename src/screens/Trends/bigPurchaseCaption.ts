import { formatDayMonth } from '../../domain/format/formatDayMonth';
import { prettyMerchantName } from '../../domain/merchants/prettyMerchantName';
import type { BigPurchase } from '../../domain/trends/BigPurchase';

export function bigPurchaseCaption({ purchase }: BigPurchase): string {
  const { merchant, date } = purchase.record.operation;
  return `${prettyMerchantName(merchant)}, ${formatDayMonth(date)}`;
}
