import { bindScreen } from '../../../app/bindScreen';
import { PaydayRing } from '../../../charts/PaydayRing';
import { paydayRingShare } from '../../../domain/payday/paydayRingShare';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import type { Payday } from '../../../domain/payday/Payday';
import { CARD_HUES } from './CARD_HUES';
import { paydayFoot } from './paydayFoot';
import { paydayOfSummary } from './paydayOfSummary';
import { PaydayDays } from './PaydayDays';
import { PaydayValue } from './PaydayValue';
import type { SummaryInput } from './SummaryInput';

const LOOK = { title: 'До зарплаты', hue: CARD_HUES.payday, warm: true } as const;

export function paydayCard(input: SummaryInput): GlassCardProps | null {
  const payday = paydayOfSummary(input);
  if (payday === null) return null;
  const onOpen = bindScreen(input.open, { name: 'payday' });
  return { ...LOOK, ...paydayParts(payday), onOpen };
}

function paydayParts(payday: Payday): GlassCardProps {
  const art = <PaydayRing share={paydayRingShare(payday)} />;
  const small = { children: <PaydayDays payday={payday} />, art };
  const children = <PaydayValue payday={payday} />;
  return { ...LOOK, children, art, small, foot: paydayFoot(payday) };
}
