import { useState } from 'react';
import type { CardSize } from '../../../domain/summaryLayout/CardSize';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { rectOf } from './rectOf';
import { ResizeArcButton } from './ResizeArcButton';
import type { ResizeGhost } from './ResizeGhost';
import { ResizeGhostView } from './ResizeGhostView';
import { useResizeGesture } from './useResizeGesture';

type Props = {
  id: string;
  size: CardSize;
  card: GlassCardProps;
  frameRef: React.RefObject<HTMLDivElement | null>;
};

export function ResizeArc({ id, size, card, frameRef }: Props): React.JSX.Element {
  const [ghost, setGhost] = useState<ResizeGhost | null>(null);
  const { props } = useResizeGesture({ id, size, frameRect: rectOf(frameRef), onGhost: setGhost });
  return (
    <>
      <ResizeArcButton props={props} />
      <ResizeGhostView {...{ ghost, card, size }} />
    </>
  );
}
