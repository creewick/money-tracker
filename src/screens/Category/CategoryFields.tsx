import { FormGroup } from '../../ui/Form/FormGroup';
import type { CategorySectionProps } from './CategorySectionProps';
import { CategoryNameField } from './CategoryNameField';
import { RequiredField } from './RequiredField';
import { ShowInTrendsField } from './ShowInTrendsField';

export function CategoryFields(props: CategorySectionProps): React.JSX.Element {
  return (
    <FormGroup>
      <CategoryNameField {...props} />
      {props.category.kind === 'expense' ? <RequiredField {...props} /> : null}
      <ShowInTrendsField {...props} />
    </FormGroup>
  );
}
