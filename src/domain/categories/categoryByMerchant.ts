import type { BuiltinCategoryId } from './BuiltinCategoryId';
import { MERCHANT_RULES } from './MERCHANT_RULES';

export function categoryByMerchant(merchant: string): BuiltinCategoryId | null {
  const name = merchant.toLowerCase();
  return MERCHANT_RULES.find(([pattern]) => pattern.test(name))?.[1] ?? null;
}
