import type { Account } from '../../../domain/accounts/Account';
import { formatAmount } from '../../../domain/format/formatAmount';
import { Columns } from '../../../ui/Columns/Columns';
import type { ColumnItem } from '../../../ui/Columns/ColumnItem';
import { ColumnRows } from '../../../ui/Columns/ColumnRows';
import { paletteStyle } from '../../../ui/paletteStyle';

const NO_BALANCE = '—';
const MAX_ACCOUNTS_IN_COLUMNS = 3;

export function AccountColumns({ accounts }: { accounts: readonly Account[] }): React.JSX.Element {
  const items = accounts.map(toColumn);
  if (items.length > MAX_ACCOUNTS_IN_COLUMNS) return <ColumnRows items={items} />;
  return <Columns items={items} compact />;
}

function toColumn(account: Account): ColumnItem {
  const known = account.balance !== null;
  const value = account.balance === null ? NO_BALANCE : formatAmount(account.balance.value);
  const tint = paletteStyle(account.color);
  return { key: account.id, label: account.name, value, ...(known ? { unit: '₸' } : {}), tint };
}
