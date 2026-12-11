import { Bars } from '../../../charts/Bars';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { SavingsValue } from './SavingsValue';
import { savingsFoot } from './savingsFoot';
import type { SummaryInput } from './SummaryInput';

type Ends = readonly (number | null)[];

export function savingsCardParts(input: SummaryInput, ends: Ends): GlassCardProps {
  const foot = savingsFoot(input, ends.at(-1) ?? 0);
  const art = <Bars values={ends} tone="saving" />;
  const parts = { children: <SavingsValue ends={ends} />, art };
  return foot === undefined ? parts : { ...parts, foot };
}
