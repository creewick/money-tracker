import { useEffect, useRef } from 'react';
import type { DragTracking } from './DragTracking';
import { trackPointer } from './trackPointer';

type Tracking = Omit<DragTracking, 'ghost'>;

export function useGhostTracking(tracking: Tracking): React.RefObject<HTMLDivElement | null> {
  const ref = useRef<HTMLDivElement>(null);
  const { drag, onOver, onDrop } = tracking;
  useEffect(() => {
    const ghost = ref.current;
    return ghost === null ? undefined : trackPointer({ ghost, drag, onOver, onDrop });
  }, [drag, onOver, onDrop]);
  return ref;
}
