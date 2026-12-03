import type { AccountIcon } from '../../domain/accounts/AccountIcon';
import { IconPicker } from '../../ui/IconPicker/IconPicker';
import { Section } from '../../ui/Section/Section';
import type { AccountSectionProps } from './AccountSectionProps';

export function AccountIconSection({ account, update }: AccountSectionProps): React.JSX.Element {
  const select = (icon: AccountIcon): void => {
    update({ icon });
  };
  return <Section title="Иконка">{<IconPicker account={account} onSelect={select} />}</Section>;
}
