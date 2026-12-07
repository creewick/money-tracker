import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import type { ArrangedCard } from './ArrangedCard';
import type { SummaryInput } from './cards/SummaryInput';

export type SummaryContent =
  | { editable: false; cards: readonly GlassCardProps[] }
  | { editable: true; input: SummaryInput; entries: readonly ArrangedCard[] };
