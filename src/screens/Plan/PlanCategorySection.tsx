import { useCategoryOf } from '../../state/useCategoryOf';
import { FormGroup } from '../../ui/Form/FormGroup';
import { PickerField } from '../../ui/Form/PickerField';
import { Section } from '../../ui/Section/Section';
import { PlanCategoryWheel } from './PlanCategoryWheel';
import type { PlanSectionProps } from './PlanSectionProps';

export function PlanCategorySection(props: PlanSectionProps): React.JSX.Element {
  const { name } = useCategoryOf(props.plan.categoryId);
  const picker = <PickerField label={name}>{<PlanCategoryWheel {...props} />}</PickerField>;
  return <Section title="Категория">{<FormGroup>{picker}</FormGroup>}</Section>;
}
