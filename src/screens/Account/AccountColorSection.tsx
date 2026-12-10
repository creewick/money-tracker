import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import { ColorPicker } from '../../ui/ColorPicker/ColorPicker';
import { StackedPickerField } from '../../ui/Form/StackedPickerField';
import type { AccountSectionProps } from './AccountSectionProps';

export function AccountColorSection({ account, update }: AccountSectionProps): React.JSX.Element {
  const select = (color: PaletteColorId): void => {
    update({ color });
  };
  const picker = <ColorPicker selected={account.color} onSelect={select} />;
  return <StackedPickerField label="Цвет">{picker}</StackedPickerField>;
}
