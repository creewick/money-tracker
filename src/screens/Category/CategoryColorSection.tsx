import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import { ColorPicker } from '../../ui/ColorPicker/ColorPicker';
import { PickerField } from '../../ui/Form/PickerField';
import type { CategorySectionProps } from './CategorySectionProps';

export function CategoryColorSection({
  category,
  update,
}: CategorySectionProps): React.JSX.Element {
  const onSelect = (color: PaletteColorId): void => {
    update({ color });
  };
  const picker = <ColorPicker selected={category.color} onSelect={onSelect} />;
  return <PickerField label="Цвет">{picker}</PickerField>;
}
