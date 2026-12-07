import { use, type HTMLAttributes } from 'react';
import { cx } from '../cx';
import { CARD_ID_ATTRIBUTE } from './CARD_ID_ATTRIBUTE';
import type { Drag } from './Drag';
import { EditModeContext } from './EditModeContext';
import { frameLook } from './frameLook';
import { useItemPress } from './useItemPress';
import styles from './Reorder.module.css';

type Input = { id: string; index: number; drag: Drag };
type Slot = {
  editing: boolean;
  ref: React.RefObject<HTMLDivElement | null>;
  frame: HTMLAttributes<HTMLDivElement>;
};

export function useSlot({ id, index, drag }: Input): Slot {
  const { editing, onEdit } = use(EditModeContext);
  const { ref, press } = useItemPress({ id, editing, onEdit, onDragStart: drag.start });
  const look = frameLook({ index, editing, dragging: drag.drag?.id === id, hidden: false });
  const marks = { [CARD_ID_ATTRIBUTE]: id, 'data-editing': editing };
  const frame = { ...look, ...marks, ...press.props, className: cx(look.className, styles.slot) };
  return { editing, ref, frame };
}
