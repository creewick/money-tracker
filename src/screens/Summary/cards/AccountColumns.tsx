import type { Account } from '../../../domain/accounts/Account';
import { formatAmount } from '../../../domain/format/formatAmount';
import { Columns } from '../../../ui/Columns/Columns';
import type { ColumnItem } from '../../../ui/Columns/ColumnItem';
import { paletteStyle } from '../../../ui/paletteStyle';

const NO_BALANCE = '—';

export function AccountColumns({ accounts }: { accounts: readonly Account[] }): React.JSX.Element {
  return <Columns items={accounts.map(toColumn)} />;
}

function toColumn(account: Account): ColumnItem {
  const known = account.balance !== null;
  const value = account.balance === null ? NO_BALANCE : formatAmount(account.balance.value);
  const look = { tint: paletteStyle(account.color), dim: !account.inBudget };
  return { key: account.id, label: account.name, value, ...(known ? { unit: '₸' } : {}), ...look };
}
