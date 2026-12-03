import { Bars } from '../../../charts/Bars';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { CARD_HUES } from './CARD_HUES';
import { operationsFoot } from './operationsFoot';
import { StatementFreshness } from './StatementFreshness';
import type { SummaryInput } from './SummaryInput';
import { weekSpending } from './weekSpending';

export function operationsCard(input: SummaryInput): GlassCardProps {
  return {
    title: 'Операции',
    hue: CARD_HUES.operations,
    artShape: 'wide',
    children: <StatementFreshness input={input} />,
    art: <Bars values={weekSpending(input)} tone="expense" />,
    foot: operationsFoot(input),
  };
}
