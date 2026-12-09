import { useRef, type CSSProperties, type RefObject } from 'react';
import type { InfoHandler } from '../../ui/Form/InfoHandler';
import { hintArrowStyle } from './hintArrowStyle';
import { useAnchor } from './useAnchor';

type Frame = { ref: RefObject<HTMLDivElement | null>; style: CSSProperties | undefined };
type HintAnchor = { anchor: number | null; onInfo: InfoHandler; close: () => void; frame: Frame };

export function useHintAnchor(): HintAnchor {
  const ref = useRef<HTMLDivElement>(null);
  const { anchor, onInfo, close } = useAnchor(ref);
  return { anchor, onInfo, close, frame: { ref, style: hintArrowStyle(anchor) } };
}
