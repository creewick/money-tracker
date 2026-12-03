import type { Account } from '../../domain/accounts/Account';
import { FormGroup } from '../../ui/Form/FormGroup';
import { ListRow } from '../../ui/ListRow/ListRow';
import { useDeleteAccount } from './useDeleteAccount';

export function DeleteAccountButton({ account }: { account: Account }): React.JSX.Element {
  const remove = useDeleteAccount(account);
  return (
    <FormGroup>
      <ListRow title="Удалить счёт" tone="danger" onClick={remove} />
    </FormGroup>
  );
}
