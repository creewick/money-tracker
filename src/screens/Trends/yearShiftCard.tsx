import { bindScreen } from '../../app/bindScreen';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { cardLook } from './cardLook';
import { shiftHead } from './shiftHead';
import { YearShiftBody } from './YearShiftBody';
import { yearShiftChips } from './yearShiftChips';
import type { YearShiftItem } from './YearShiftItem';
import type { YearShiftSource } from './YearShiftSource';

export function yearShiftCard(item: YearShiftItem, { data, ctx }: YearShiftSource): GlassCardProps {
  const chips = yearShiftChips(item.chip, data);
  const onOpen = bindScreen(ctx.open, { name: 'search', chips });
  const children = <YearShiftBody item={item} year={data.year} />;
  return { ...cardLook(item.look), ...shiftHead(item), children, onOpen };
}
