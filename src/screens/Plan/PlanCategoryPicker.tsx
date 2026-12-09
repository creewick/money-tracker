import { useCategoryOf } from '../../state/useCategoryOf';
import { categoryLabel } from '../../ui/categoryLabel';
import { StackedPickerField } from '../../ui/Form/StackedPickerField';
import { CategoryPickerGrid } from '../CategoryPicker/CategoryPickerGrid';
import type { PlanSectionProps } from './PlanSectionProps';
import { usePlanCategoryChoice } from './usePlanCategoryChoice';

export function PlanCategoryPicker(props: PlanSectionProps): React.JSX.Element {
  const label = categoryLabel(useCategoryOf(props.plan.categoryId).name);
  const grid = { currentId: props.plan.categoryId, amount: props.plan.amount };
  const onSelect = usePlanCategoryChoice(props);
  return (
    <StackedPickerField label={label}>
      <CategoryPickerGrid {...grid} onSelect={onSelect} />
    </StackedPickerField>
  );
}
