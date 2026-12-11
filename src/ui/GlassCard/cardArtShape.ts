import type { CardSize } from '../../domain/summaryLayout/CardSize';
import type { GlassCardProps } from './GlassCardProps';

type Shape = GlassCardProps['artShape'];

export function cardArtShape(shape: Shape, size: CardSize, side: boolean): Shape {
  return size === 'wide' || side ? shape : 'fill';
}
