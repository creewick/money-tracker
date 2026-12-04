import { useCategoryOf } from '../../state/useCategoryOf';
import { FormGroup } from '../../ui/Form/FormGroup';
import { StackedPickerField } from '../../ui/Form/StackedPickerField';
import { Section } from '../../ui/Section/Section';
import { PlanCategoryWheel } from './PlanCategoryWheel';
import type { PlanSectionProps } from './PlanSectionProps';

export function PlanCategorySection(props: PlanSectionProps): React.JSX.Element {
  const { name } = useCategoryOf(props.plan.categoryId);
  const picker = (
    <StackedPickerField label={name}>{<PlanCategoryWheel {...props} />}</StackedPickerField>
  );
  return <Section title="Категория">{<FormGroup>{picker}</FormGroup>}</Section>;
}
