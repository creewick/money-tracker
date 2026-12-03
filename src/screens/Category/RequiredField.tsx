import { SwitchField } from '../../ui/Form/SwitchField';
import type { CategorySectionProps } from './CategorySectionProps';

export function RequiredField({ category, update }: CategorySectionProps): React.JSX.Element {
  const toggle = (required: boolean): void => {
    update({ required });
  };
  return <SwitchField label="Обязательные расходы" checked={category.required} onChange={toggle} />;
}
