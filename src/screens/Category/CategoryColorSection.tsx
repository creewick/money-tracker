import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import { ColorPicker } from '../../ui/ColorPicker/ColorPicker';
import { StackedPickerField } from '../../ui/Form/StackedPickerField';
import type { CategorySectionProps } from './CategorySectionProps';

export function CategoryColorSection({
  category,
  update,
}: CategorySectionProps): React.JSX.Element {
  const onSelect = (color: PaletteColorId): void => {
    update({ color });
  };
  const picker = <ColorPicker selected={category.color} onSelect={onSelect} />;
  return <StackedPickerField label="Цвет">{picker}</StackedPickerField>;
}
