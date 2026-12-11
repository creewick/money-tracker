import type { LongPress } from '../../../ui/LongPress/LongPress';
import type { ArrangedCard } from '../ArrangedCard';
import { CARD_ID_ATTRIBUTE } from '../../../ui/Reorder/CARD_ID_ATTRIBUTE';
import { frameLook } from '../../../ui/Reorder/frameLook';
import { ItemCard } from './ItemCard';
import { LayoutTip } from './LayoutTip';

export type FrameState = { index: number; editing: boolean; dragging: boolean };
type Props = FrameState & {
  item: ArrangedCard;
  frameRef: React.RefObject<HTMLDivElement | null>;
  press: LongPress;
};

export function ItemFrame({ item, frameRef, press, ...state }: Props): React.JSX.Element {
  const id = { [CARD_ID_ATTRIBUTE]: item.id, 'data-size': item.size };
  const look = frameLook({ ...state, hidden: item.hidden });
  return (
    <div ref={frameRef} {...look} {...id} {...press.props}>
      <ItemCard item={item} editing={state.editing} frameRef={frameRef} />
      {state.index === 0 && !state.editing ? <LayoutTip /> : null}
    </div>
  );
}
