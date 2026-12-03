import type { Account } from '../../domain/accounts/Account';
import { deleteAccount } from '../../state/deleteAccount';
import { errorMessage } from '../../state/errorMessage';
import { confirmAction } from '../../telegram/confirmAction';
import { showToast } from '../../ui/Toast/showToast';

export async function confirmAndDeleteAccount(account: Account, leave: () => void): Promise<void> {
  const confirmed = await confirmAction(`Удалить счёт «${account.name}» и все его операции?`);
  if (!confirmed) return;
  leave();
  showToast(await deletionResult(account));
}

async function deletionResult(account: Account): Promise<string> {
  try {
    await deleteAccount(account);
    return `Счёт «${account.name}» удалён`;
  } catch (error) {
    return `Не удалось удалить данные счёта: ${errorMessage(error)}`;
  }
}
