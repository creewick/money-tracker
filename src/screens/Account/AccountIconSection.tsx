import { ACCOUNT_ICONS } from '../../domain/accounts/ACCOUNT_ICONS';
import type { AccountIcon } from '../../domain/accounts/AccountIcon';
import { IconPicker } from '../../ui/IconPicker/IconPicker';
import { Section } from '../../ui/Section/Section';
import type { AccountSectionProps } from './AccountSectionProps';

export function AccountIconSection({ account, update }: AccountSectionProps): React.JSX.Element {
  const onSelect = (icon: AccountIcon): void => {
    update({ icon });
  };
  const picker = { icons: ACCOUNT_ICONS, selected: account.icon, color: account.color, onSelect };
  return <Section title="Иконка">{<IconPicker {...picker} />}</Section>;
}
