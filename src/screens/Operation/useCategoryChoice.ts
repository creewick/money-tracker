import { nextCategoryId } from '../../domain/categories/nextCategoryId';
import { setOperationCategory } from '../../domain/overrides/setOperationCategory';
import type { OperationRecord } from '../../domain/search/OperationRecord';
import { updateOverrides } from '../../state/updateOverrides';
import { categoryChange } from './categoryChange';

type Choose = (categoryId: string) => void;

export function useCategoryChoice(record: OperationRecord, forMerchant: boolean): Choose {
  return (picked) => {
    const categoryId = nextCategoryId(record.categoryId, picked);
    const change = categoryChange(record, { categoryId, forMerchant });
    updateOverrides((overrides) => setOperationCategory(overrides, change));
  };
}
