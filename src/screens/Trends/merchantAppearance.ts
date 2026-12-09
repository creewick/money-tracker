import { categoryLookup } from '../../ui/categoryLookup';
import type { LookContext } from './LookContext';
import type { TrendAppearance } from './TrendAppearance';

export function merchantAppearance(key: string, ctx: LookContext): TrendAppearance {
  const merchant = ctx.merchants.find((m) => m.key === key);
  const category = categoryLookup(ctx.categories)(merchant?.categoryId ?? '');
  return { name: merchant?.name ?? key, color: category.color, icon: category.icon };
}
