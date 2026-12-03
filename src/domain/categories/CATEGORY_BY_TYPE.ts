import type { OperationType } from '../statement/OperationType';
import type { BuiltinCategoryId } from './BuiltinCategoryId';

export const CATEGORY_BY_TYPE: Record<
  Exclude<OperationType, 'buy' | 'topup'>,
  BuiltinCategoryId
> = {
  own_in: 'own',
  own_out: 'own',
  transfer: 'transfer_out',
  cash: 'cash',
  credit: 'none',
  other: 'none',
};
