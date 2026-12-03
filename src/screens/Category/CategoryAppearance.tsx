import { CategoryColorSection } from './CategoryColorSection';
import { CategoryIconSection } from './CategoryIconSection';
import type { CategorySectionProps } from './CategorySectionProps';

export function CategoryAppearance(props: CategorySectionProps): React.JSX.Element {
  return (
    <>
      <CategoryColorSection {...props} />
      <CategoryIconSection {...props} />
    </>
  );
}
