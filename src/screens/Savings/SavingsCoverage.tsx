import { depositTotalOn } from '../../domain/savings/depositTotalOn';
import { savingsCoverage } from '../../domain/savings/savingsCoverage';
import { Columns } from '../../ui/Columns/Columns';
import { coverageColumns } from './coverageColumns';
import { usualOutlayOf } from './usualOutlayOf';
import type { SavingsInput } from './SavingsInput';

const COVERAGE_COLUMNS = 2;

export function SavingsCoverage(input: SavingsInput): React.JSX.Element | null {
  const saved = depositTotalOn(input.ledger, input.today) ?? 0;
  const outlay = usualOutlayOf(input);
  if (outlay === null) return null;
  const items = coverageColumns(outlay, savingsCoverage(saved, outlay));
  return <Columns items={items} max={COVERAGE_COLUMNS} large />;
}
