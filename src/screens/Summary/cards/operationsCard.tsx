import { bindScreen } from '../../../app/bindScreen';
import { operationsVerdict } from '../../../domain/summary/operationsVerdict';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { CARD_HUES } from './CARD_HUES';
import { OperationsArt } from './OperationsArt';
import { operationsParts } from './operationsParts';
import { StatementFreshness } from './StatementFreshness';
import type { SummaryInput } from './SummaryInput';

const LOOK = { title: 'Операции', hue: CARD_HUES.operations, artShape: 'wide' } as const;

export function operationsCard(input: SummaryInput): GlassCardProps {
  const children = <StatementFreshness input={input} />;
  const parts = operationsParts(input);
  const art = <OperationsArt {...parts} categories={input.categories} />;
  const onOpen = bindScreen(input.open, { name: 'operations' });
  return { ...LOOK, children, art, foot: operationsVerdict(parts.state), onOpen };
}
