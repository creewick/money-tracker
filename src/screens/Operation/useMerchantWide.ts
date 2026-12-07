import { dropMerchantCategory } from '../../domain/overrides/dropMerchantCategory';
import { isMerchantWide } from '../../domain/overrides/isMerchantWide';
import { setOperationCategory } from '../../domain/overrides/setOperationCategory';
import type { OperationRecord } from '../../domain/search/OperationRecord';
import { overridesState } from '../../state/overridesState';
import { updateOverrides } from '../../state/updateOverrides';
import { useValueStore } from '../../state/useValueStore';
import { categoryChange } from './categoryChange';

export function useMerchantWide(record: OperationRecord): [boolean, (on: boolean) => void] {
  const change = categoryChange(record, { categoryId: record.categoryId, forMerchant: true });
  const toggle = (on: boolean): void => {
    const apply = on ? setOperationCategory : dropMerchantCategory;
    updateOverrides((overrides) => apply(overrides, change));
  };
  return [isMerchantWide(useValueStore(overridesState), change), toggle];
}
