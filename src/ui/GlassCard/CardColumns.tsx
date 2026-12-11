import type { ReactNode } from 'react';
import { CardStack } from './CardStack';
import styles from './GlassCard.module.css';

type Props = { header: ReactNode; cards: readonly ReactNode[] };

export function CardColumns({ header, cards }: Props): React.JSX.Element {
  const [left, right] = [0, 1].map((side) => cards.filter((_, index) => index % 2 === side));
  return (
    <div className={styles.columns}>
      <CardStack>{[header, left]}</CardStack>
      <CardStack>{right}</CardStack>
    </div>
  );
}
