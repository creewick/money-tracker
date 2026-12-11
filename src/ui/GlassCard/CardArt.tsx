import type { ReactNode } from 'react';
import type { GlassCardProps } from './GlassCardProps';
import styles from './GlassCard.module.css';

type Props = { art: ReactNode; shape: GlassCardProps['artShape']; bleed: boolean };

export function CardArt({ art, shape = 'square', bleed }: Props): React.JSX.Element | null {
  if (shape === 'none' || art === null) return null;
  return (
    <div className={styles.art} data-shape={shape} data-bleed={bleed} aria-hidden="true">
      {art ?? <i className={styles.phArt} />}
    </div>
  );
}
