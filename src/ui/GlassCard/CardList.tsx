import { TWO_COLUMNS_QUERY } from '../TWO_COLUMNS_QUERY';
import { useMediaQuery } from '../useMediaQuery';
import { CardColumn } from './CardColumn';
import type { GlassCardProps } from './GlassCardProps';
import styles from './GlassCard.module.css';

type CardListProps = { cards: readonly GlassCardProps[] };

export function CardList({ cards }: CardListProps): React.JSX.Element {
  const twoColumns = useMediaQuery(TWO_COLUMNS_QUERY);
  if (!twoColumns) return <CardColumn cards={cards} />;
  return (
    <div className={styles.columns}>
      <CardColumn cards={cards.filter((_, index) => index % 2 === 0)} />
      <CardColumn cards={cards.filter((_, index) => index % 2 === 1)} />
    </div>
  );
}
