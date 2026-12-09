import type { Trend } from './Trend';
import { TRENDS } from './TRENDS';

export function isShadowedBy(
  category: Trend,
  merchant: Trend,
  parent: string | undefined,
): boolean {
  if (parent !== category.categoryId || merchant.kind !== category.kind) return false;
  if (Math.sign(merchant.change) !== Math.sign(category.change)) return false;
  return merchant.impact >= category.impact * TRENDS.shadowShare;
}
