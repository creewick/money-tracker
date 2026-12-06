import { useRef } from 'react';
import { hapticSelection } from '../../../telegram/hapticSelection';
import type { LongPress } from '../../../ui/LongPress/LongPress';
import type { PressFire } from '../../../ui/LongPress/PressFire';
import { useLongPress } from '../../../ui/LongPress/useLongPress';
import { dragStartOf } from './dragStartOf';
import { EDIT_TIMING } from './EDIT_TIMING';
import type { ItemHandlers } from './ItemHandlers';

type Input = ItemHandlers & { id: string; editing: boolean };
type ItemPress = { ref: React.RefObject<HTMLDivElement | null>; press: LongPress };

export function useItemPress(input: Input): ItemPress {
  const ref = useRef<HTMLDivElement>(null);
  const delay = input.editing ? EDIT_TIMING.startDragMs : EDIT_TIMING.enterEditMs;
  const press = useLongPress(delay, (event) => {
    hapticSelection();
    pressed(input, ref.current, event);
  });
  return { ref, press };
}

function pressed(input: Input, element: HTMLElement | null, event: PressFire): void {
  if (!input.editing) input.onEdit();
  else if (element !== null) input.onDragStart(dragStartOf(input.id, element, event));
}
