import type { Account } from '../../domain/accounts/Account';
import { AccountChip } from '../../ui/AccountChip/AccountChip';
import { accountBalanceText } from '../../ui/accountBalanceText';
import { ListRow } from '../../ui/ListRow/ListRow';
import type { AccountChoice } from '../ImportContext';

type Props = { account: Account; onChoose: (choice: AccountChoice) => void };

export function CandidateRow({ account, onChoose }: Props): React.JSX.Element {
  const choose = (): void => {
    onChoose(account);
  };
  const value = accountBalanceText(account);
  const icon = <AccountChip account={account} />;
  return <ListRow icon={icon} title={account.name} value={value} onClick={choose} />;
}
