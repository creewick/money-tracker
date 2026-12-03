import type { Account } from '../../domain/accounts/Account';
import { IconChip } from '../../ui/IconChip/IconChip';
import { accountBalanceText } from '../../ui/accountBalanceText';
import { ListRow } from '../../ui/ListRow/ListRow';
import type { AccountChoice } from '../ImportContext';

type Props = { account: Account; onChoose: (choice: AccountChoice) => void };

export function CandidateRow({ account, onChoose }: Props): React.JSX.Element {
  const choose = (): void => {
    onChoose(account);
  };
  const value = accountBalanceText(account);
  const icon = <IconChip color={account.color} icon={account.icon} />;
  return <ListRow icon={icon} title={account.name} value={value} onClick={choose} />;
}
