import { CategoryActions } from './CategoryActions';
import { CategoryAppearance } from './CategoryAppearance';
import type { CategorySectionProps } from './CategorySectionProps';

export function CategoryStyleAndActions(props: CategorySectionProps): React.JSX.Element {
  return (
    <>
      <CategoryAppearance {...props} />
      <CategoryActions {...props} />
    </>
  );
}
