import type { ReactNode } from 'react';
import type { GlassCardProps } from './GlassCardProps';
import styles from './GlassCard.module.css';

type Props = { art: ReactNode; shape: GlassCardProps['artShape'] };

export function CardArt({ art, shape = 'square' }: Props): React.JSX.Element | null {
  if (shape === 'none') return null;
  return (
    <div className={styles.art} data-shape={shape} aria-hidden="true">
      {art === undefined ? <i className={styles.phArt} /> : art}
    </div>
  );
}
