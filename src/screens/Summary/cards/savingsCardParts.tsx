import { BalanceLineFit } from '../../../charts/BalanceLineFit';
import { savingsWeekly } from '../../../domain/savings/savingsWeekly';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { SavingsValue } from './SavingsValue';
import { savingsFoot } from './savingsFoot';
import type { SummaryInput } from './SummaryInput';

type Ends = readonly (number | null)[];

export function savingsCardParts(input: SummaryInput, ends: Ends): GlassCardProps {
  const foot = savingsFoot(input, ends.at(-1) ?? 0);
  const line = savingsWeekly(input.ledger, input.today);
  const art = <BalanceLineFit line={line} tone="saving" />;
  const parts = { children: <SavingsValue ends={ends} />, art, bleed: true };
  return foot === undefined ? parts : { ...parts, foot };
}
