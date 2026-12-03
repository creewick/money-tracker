import { TextField } from '../../ui/Form/TextField';
import type { CategorySectionProps } from './CategorySectionProps';

export function CategoryNameField({ category, update }: CategorySectionProps): React.JSX.Element {
  const rename = (name: string): void => {
    update({ name });
  };
  return <TextField label="Название" value={category.name} onChange={rename} />;
}
