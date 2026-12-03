import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import { ColorPicker } from '../../ui/ColorPicker/ColorPicker';
import { Section } from '../../ui/Section/Section';
import type { CategorySectionProps } from './CategorySectionProps';

export function CategoryColorSection({
  category,
  update,
}: CategorySectionProps): React.JSX.Element {
  const onSelect = (color: PaletteColorId): void => {
    update({ color });
  };
  const picker = <ColorPicker selected={category.color} onSelect={onSelect} />;
  return <Section title="Цвет">{picker}</Section>;
}
