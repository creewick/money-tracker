import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import type { YearShiftItem } from './YearShiftItem';

export function shiftHead({ id, name }: YearShiftItem): GlassCardProps {
  return { id, title: name, artShape: 'none' };
}
