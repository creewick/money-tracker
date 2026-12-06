import { createPortal } from 'react-dom';
import { GlassCard } from '../../../ui/GlassCard/GlassCard';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import type { DragState } from './DragState';
import { ghostStyle } from './ghostStyle';
import { useGhostTracking } from './useGhostTracking';
import styles from '../Summary.module.css';

type Props = {
  drag: DragState;
  card: GlassCardProps;
  onOver: (id: string) => void;
  onDrop: () => void;
};

export function DragGhost({ card, ...tracking }: Props): React.JSX.Element {
  const ref = useGhostTracking(tracking);
  const ghost = (
    <div ref={ref} className={styles.ghost} style={ghostStyle(tracking.drag.rect)}>
      <GlassCard {...card} onOpen={undefined} />
    </div>
  );
  return createPortal(ghost, document.body);
}
