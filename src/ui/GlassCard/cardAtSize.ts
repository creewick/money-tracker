import { DEFAULT_CARD_SIZE } from '../../domain/summaryLayout/DEFAULT_CARD_SIZE';
import type { CardSize } from '../../domain/summaryLayout/CardSize';
import type { GlassCardProps } from './GlassCardProps';

type Sized = GlassCardProps & { size: CardSize };

export function cardAtSize(props: GlassCardProps): Sized {
  const size = props.size ?? DEFAULT_CARD_SIZE;
  if (size === 'large') return { ...props, ...props.large, size };
  if (size === 'wide') return { ...props, size };
  return { ...props, foot: undefined, ...props.small, size };
}
