import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import { ColorPicker } from '../../ui/ColorPicker/ColorPicker';
import { PickerField } from '../../ui/Form/PickerField';
import type { AccountSectionProps } from './AccountSectionProps';

export function AccountColorSection({ account, update }: AccountSectionProps): React.JSX.Element {
  const select = (color: PaletteColorId): void => {
    update({ color });
  };
  const picker = <ColorPicker selected={account.color} onSelect={select} />;
  return <PickerField label="Цвет">{picker}</PickerField>;
}
