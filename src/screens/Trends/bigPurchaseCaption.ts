import { formatDayMonth } from '../../domain/format/formatDayMonth';
import type { BigPurchase } from '../../domain/trends/BigPurchase';

export function bigPurchaseCaption({ purchase }: BigPurchase, name: string): string {
  return `${name}, ${formatDayMonth(purchase.record.operation.date)}`;
}
