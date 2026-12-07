import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { DragState } from './DragState';
import { ghostStyle } from './ghostStyle';
import { useGhostTracking } from './useGhostTracking';
import styles from './Reorder.module.css';

type Props = {
  drag: DragState;
  children: ReactNode;
  onOver: (id: string) => void;
  onDrop: () => void;
};

export function DragGhost({ children, ...tracking }: Props): React.JSX.Element {
  const ref = useGhostTracking(tracking);
  const ghost = (
    <div ref={ref} className={styles.ghost} style={ghostStyle(tracking.drag.rect)}>
      {children}
    </div>
  );
  return createPortal(ghost, document.body);
}
