import { ACCOUNT_ICONS } from '../../domain/accounts/ACCOUNT_ICONS';
import type { AccountIcon } from '../../domain/accounts/AccountIcon';
import { IconPicker } from '../../ui/IconPicker/IconPicker';
import { StackedPickerField } from '../../ui/Form/StackedPickerField';
import type { AccountSectionProps } from './AccountSectionProps';

export function AccountIconSection({ account, update }: AccountSectionProps): React.JSX.Element {
  const onSelect = (icon: AccountIcon): void => {
    update({ icon });
  };
  const picker = { icons: ACCOUNT_ICONS, selected: account.icon, color: account.color, onSelect };
  return <StackedPickerField label="Иконка">{<IconPicker {...picker} />}</StackedPickerField>;
}
