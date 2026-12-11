import type { ReactNode } from 'react';
import type { CardLook } from './CardLook';
import styles from './GlassCard.module.css';

type Props = { look: CardLook; children: ReactNode };

export function CardShell({ look, children }: Props): React.JSX.Element {
  return (
    <div className={styles.card} data-size={look.size} data-side={look.side}>
      {children}
    </div>
  );
}
