import { createPortal } from 'react-dom';
import type { CardSize } from '../../../domain/summaryLayout/CardSize';
import { GlassCard } from '../../../ui/GlassCard/GlassCard';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { ghostScale } from './ghostScale';
import type { ResizeGhost } from './ResizeGhost';
import styles from '../../../ui/Reorder/Reorder.module.css';

type Props = { ghost: ResizeGhost | null; card: GlassCardProps; size: CardSize };

export function ResizeGhostView({ ghost, card, size }: Props): React.JSX.Element | null {
  if (ghost === null) return null;
  return createPortal(
    <div className={styles.resizeGhost} style={{ ...ghost.base, transform: ghostScale(ghost) }}>
      <GlassCard {...card} size={size} onOpen={undefined} />
    </div>,
    document.body,
  );
}
