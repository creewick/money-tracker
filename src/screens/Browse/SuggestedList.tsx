import type { Category } from '../../domain/categories/Category';
import { FormGroup } from '../../ui/Form/FormGroup';
import { SuggestedCategoryRow } from './SuggestedCategoryRow';

type Props = { categories: readonly Category[]; onDone: () => void };

export function SuggestedList({ categories, onDone }: Props): React.JSX.Element {
  return (
    <FormGroup>
      {categories.map((c) => (
        <SuggestedCategoryRow key={c.id} category={c} onDone={onDone} />
      ))}
    </FormGroup>
  );
}
