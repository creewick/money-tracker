import { bindScreen } from '../../../app/bindScreen';
import { PaydayRing } from '../../../charts/PaydayRing';
import { paydayRingShare } from '../../../domain/payday/paydayRingShare';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { CARD_HUES } from './CARD_HUES';
import { paydayOfSummary } from './paydayOfSummary';
import { PaydayValue } from './PaydayValue';
import type { SummaryInput } from './SummaryInput';

const LOOK = { title: 'До зарплаты', hue: CARD_HUES.payday, warm: true } as const;

export function paydayCard(input: SummaryInput): GlassCardProps | null {
  const payday = paydayOfSummary(input);
  if (payday === null) return null;
  const art = <PaydayRing share={paydayRingShare(payday)} />;
  const parts = { children: <PaydayValue payday={payday} />, art };
  return { ...LOOK, ...parts, onOpen: bindScreen(input.open, { name: 'payday' }) };
}
