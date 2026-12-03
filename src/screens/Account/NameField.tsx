import { TextField } from '../../ui/Form/TextField';
import type { AccountSectionProps } from './AccountSectionProps';

export function NameField({ account, update }: AccountSectionProps): React.JSX.Element {
  const rename = (name: string): void => {
    update({ name });
  };
  return <TextField label="Название" value={account.name} onChange={rename} />;
}
