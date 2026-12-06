import { CardSurface } from './CardSurface';
import type { GlassCardProps } from './GlassCardProps';
import { useCardWrap } from './useCardWrap';
import styles from './GlassCard.module.css';

export function GlassCard(props: GlassCardProps): React.JSX.Element {
  return (
    <div {...useCardWrap(props)}>
      <i className={styles.glow} aria-hidden="true" />
      <CardSurface {...props} />
    </div>
  );
}
