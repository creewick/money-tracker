import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import type { ArrangedCard } from './ArrangedCard';

export type SummaryContent =
  | { editable: false; cards: readonly GlassCardProps[] }
  | { editable: true; entries: readonly ArrangedCard[] };
