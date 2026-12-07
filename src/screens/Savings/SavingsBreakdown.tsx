import { depositBalances } from '../../domain/savings/depositBalances';
import { Columns } from '../../ui/Columns/Columns';
import { depositColumns } from './depositColumns';
import type { SavingsInput } from './SavingsInput';

const DEPOSIT_COLUMNS = 2;

export function SavingsBreakdown({ ledger, today }: SavingsInput): React.JSX.Element {
  const items = depositColumns(depositBalances(ledger, today));
  return <Columns items={items} max={DEPOSIT_COLUMNS} large />;
}
