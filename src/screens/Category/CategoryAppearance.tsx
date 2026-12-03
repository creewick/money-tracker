import { FormGroup } from '../../ui/Form/FormGroup';
import { CategoryColorSection } from './CategoryColorSection';
import { CategoryIconSection } from './CategoryIconSection';
import type { CategorySectionProps } from './CategorySectionProps';

export function CategoryAppearance(props: CategorySectionProps): React.JSX.Element {
  return (
    <FormGroup>
      <CategoryColorSection {...props} />
      <CategoryIconSection {...props} />
    </FormGroup>
  );
}
