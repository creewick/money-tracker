import type { StatementOperation } from '../statement/StatementOperation';
import { CATEGORY_BY_TYPE } from './CATEGORY_BY_TYPE';
import { categoryByMerchant } from './categoryByMerchant';
import type { BuiltinCategoryId } from './BuiltinCategoryId';

const SALARY = /зарплат/i;

export function categorizeOperation({ type, merchant }: StatementOperation): BuiltinCategoryId {
  if (type === 'buy') return categoryByMerchant(merchant) ?? 'none';
  if (type === 'topup') return SALARY.test(merchant) ? 'salary' : 'transfer_in';
  return CATEGORY_BY_TYPE[type];
}
