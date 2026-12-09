import { useState, type RefObject } from 'react';
import { bindArg } from '../../ui/bindArg';
import type { InfoHandler } from '../../ui/Form/InfoHandler';
import { centerWithin } from './centerWithin';

type Anchor = { anchor: number | null; onInfo: InfoHandler; close: () => void };

export function useAnchor(container: RefObject<HTMLElement | null>): Anchor {
  const [anchor, setAnchor] = useState<number | null>(null);
  const onInfo: InfoHandler = (button) => {
    setAnchor(anchor === null ? centerWithin(button, container.current) : null);
  };
  return { anchor, onInfo, close: bindArg(setAnchor, null) };
}
