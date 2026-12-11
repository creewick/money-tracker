import { cardAtSize } from './cardAtSize';
import { CardSurface } from './CardSurface';
import type { GlassCardProps } from './GlassCardProps';
import { useCardWrap } from './useCardWrap';
import styles from './GlassCard.module.css';

export function GlassCard(props: GlassCardProps): React.JSX.Element {
  const card = cardAtSize(props);
  return (
    <div {...useCardWrap(card)}>
      <i className={styles.glow} aria-hidden="true" />
      <CardSurface {...card} />
    </div>
  );
}
