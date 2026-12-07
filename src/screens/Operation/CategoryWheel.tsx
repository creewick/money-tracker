import type { OperationRecord } from '../../domain/search/OperationRecord';
import { CategoryGrid } from '../../ui/CategoryGrid/CategoryGrid';
import { CategoryWheelIcon } from './CategoryWheelIcon';
import { useCategoryChoice } from './useCategoryChoice';
import { useWheelCategories } from './useWheelCategories';

type Props = { record: OperationRecord; forMerchant: boolean };

const renderIcon = (id: string, selected: boolean): React.JSX.Element => (
  <CategoryWheelIcon id={id} selected={selected} />
);

export function CategoryWheel({ record, forMerchant }: Props): React.JSX.Element {
  const { ids, nameOf } = useWheelCategories(record.categoryId, record.operation.amount);
  const wheel = { items: ids, selected: record.categoryId, label: nameOf, render: renderIcon };
  return <CategoryGrid {...wheel} onSelect={useCategoryChoice(record, forMerchant)} />;
}
