import { bindScreen } from '../../../app/bindScreen';
import { Bars } from '../../../charts/Bars';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { CARD_HUES } from './CARD_HUES';
import { operationsFoot } from './operationsFoot';
import { StatementFreshness } from './StatementFreshness';
import type { SummaryInput } from './SummaryInput';
import { weekSpending } from './weekSpending';

const LOOK = { title: 'Операции', hue: CARD_HUES.operations, artShape: 'wide' } as const;

export function operationsCard(input: SummaryInput): GlassCardProps {
  const children = <StatementFreshness input={input} />;
  const art = <Bars values={weekSpending(input)} tone="expense" />;
  const onOpen = bindScreen(input.open, { name: 'operations' });
  return { ...LOOK, children, art, foot: operationsFoot(input), onOpen };
}
