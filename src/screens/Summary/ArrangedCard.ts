import type { CardSize } from '../../domain/summaryLayout/CardSize';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';

export type ArrangedCard = { id: string; card: GlassCardProps; hidden: boolean; size: CardSize };
