import { accountsState } from '../../state/accountsState';
import { useValueStore } from '../../state/useValueStore';
import { Page } from '../../ui/Page/Page';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { AccountEditor } from './AccountEditor';

export function AccountScreen({ accountId }: { accountId: string }): React.JSX.Element {
  const account = useValueStore(accountsState).find((a) => a.id === accountId);
  if (account === undefined)
    return <Page title="Счёт">{<Placeholder text="Счёт не найден" />}</Page>;
  return <Page title={account.name}>{<AccountEditor account={account} />}</Page>;
}
