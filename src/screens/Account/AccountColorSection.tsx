import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import { ColorPicker } from '../../ui/ColorPicker/ColorPicker';
import { Section } from '../../ui/Section/Section';
import type { AccountSectionProps } from './AccountSectionProps';

export function AccountColorSection({ account, update }: AccountSectionProps): React.JSX.Element {
  const select = (color: PaletteColorId): void => {
    update({ color });
  };
  return (
    <Section title="Цвет">{<ColorPicker selected={account.color} onSelect={select} />}</Section>
  );
}
