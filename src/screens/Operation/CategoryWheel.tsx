import type { OperationRecord } from '../../domain/search/OperationRecord';
import { Wheel } from '../../ui/Wheel/Wheel';
import { CategoryWheelIcon } from './CategoryWheelIcon';
import { useCategoryChoice } from './useCategoryChoice';
import { useWheelCategories } from './useWheelCategories';

type Props = { record: OperationRecord; forMerchant: boolean };

const renderIcon = (id: string, selected: boolean): React.JSX.Element => (
  <CategoryWheelIcon id={id} selected={selected} />
);

export function CategoryWheel({ record, forMerchant }: Props): React.JSX.Element {
  const { ids, nameOf } = useWheelCategories(record.categoryId);
  const wheel = { items: ids, selected: record.categoryId, label: nameOf, render: renderIcon };
  return <Wheel {...wheel} onSelect={useCategoryChoice(record, forMerchant)} />;
}
