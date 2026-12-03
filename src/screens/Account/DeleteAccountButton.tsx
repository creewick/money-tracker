import type { Account } from '../../domain/accounts/Account';
import { DangerButton } from '../../ui/DangerButton/DangerButton';
import { useDeleteAccount } from './useDeleteAccount';

export function DeleteAccountButton({ account }: { account: Account }): React.JSX.Element {
  return <DangerButton title="Удалить счёт" onClick={useDeleteAccount(account)} />;
}
