import type { DepositBalance } from '../../domain/savings/DepositBalance';
import { formatAmount } from '../../domain/format/formatAmount';
import type { ColumnItem } from '../../ui/Columns/ColumnItem';
import { paletteStyle } from '../../ui/paletteStyle';

const NO_BALANCE = '—';

export function depositColumns(deposits: readonly DepositBalance[]): ColumnItem[] {
  return deposits.map(({ account, value }) => ({
    key: account.id,
    label: account.name,
    value: value === null ? NO_BALANCE : formatAmount(value),
    ...(value === null ? {} : { unit: '₸' }),
    tint: paletteStyle(account.color),
  }));
}
