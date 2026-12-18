import { bindScreen } from '../../../app/bindScreen';
import { BalanceLine } from '../../../charts/BalanceLine';
import { buildMonthBalanceLine } from '../../../domain/balance/buildMonthBalanceLine';
import { monthOf } from '../../../domain/dates/monthOf';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { balanceTotal } from './balanceTotal';
import { balanceFootOf } from './balanceFootOf';
import { BalanceValue } from './BalanceValue';
import { CARD_HUES } from './CARD_HUES';
import type { SummaryInput } from './SummaryInput';

const LOOK = { title: 'Баланс', hue: CARD_HUES.balance, artShape: 'wide' } as const;

export function balanceCard(input: SummaryInput): GlassCardProps {
  const children = <BalanceValue total={balanceTotal(input)} />;
  const onOpen = bindScreen(input.open, { name: 'balance' });
  return { ...LOOK, children, onOpen, ...balanceArt(input), ...balanceFootOf(input) };
}

function balanceArt({ timeline, today }: SummaryInput): Pick<GlassCardProps, 'art'> {
  if (timeline === null) return {};
  return { art: <BalanceLine line={buildMonthBalanceLine(timeline, monthOf(today))} /> };
}
