import { Wheel } from '../../ui/Wheel/Wheel';
import { CategoryWheelIcon } from '../Operation/CategoryWheelIcon';
import { useWheelCategories } from '../Operation/useWheelCategories';
import type { PlanSectionProps } from './PlanSectionProps';
import { usePlanCategoryChoice } from './usePlanCategoryChoice';

const render = (id: string, selected: boolean): React.JSX.Element => (
  <CategoryWheelIcon id={id} selected={selected} />
);

export function PlanCategoryWheel(props: PlanSectionProps): React.JSX.Element {
  const { ids, nameOf } = useWheelCategories(props.plan.categoryId);
  const wheel = { items: ids, selected: props.plan.categoryId, label: nameOf, render };
  return <Wheel {...wheel} onSelect={usePlanCategoryChoice(props)} />;
}
