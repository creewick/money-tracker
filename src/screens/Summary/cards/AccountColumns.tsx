import type { Account } from '../../../domain/accounts/Account';
import { Columns } from '../../../ui/Columns/Columns';
import type { ColumnItem } from '../../../ui/Columns/ColumnItem';
import { accountBalanceText } from '../../../ui/accountBalanceText';
import { paletteStyle } from '../../../ui/paletteStyle';

export function AccountColumns({ accounts }: { accounts: readonly Account[] }): React.JSX.Element {
  return <Columns items={accounts.map(toColumn)} />;
}

function toColumn(account: Account): ColumnItem {
  const value = accountBalanceText(account);
  return {
    key: account.id,
    label: account.name,
    value,
    tint: paletteStyle(account.color),
    dim: !account.inBudget,
  };
}
