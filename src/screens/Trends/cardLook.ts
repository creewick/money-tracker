import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import type { TrendLook } from './TrendLook';

export function cardLook({ icon, hue, chroma }: TrendLook): GlassCardProps {
  return { icon, hue, chroma, tinted: true };
}
