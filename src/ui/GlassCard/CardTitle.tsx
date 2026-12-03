import type { ReactNode } from 'react';
import { ChevronIcon } from '../icons/ChevronIcon';
import styles from './GlassCard.module.css';

type CardTitleProps = { chevron: boolean; children: ReactNode };

export function CardTitle({ chevron, children }: CardTitleProps): React.JSX.Element {
  return (
    <span className={styles.title}>
      {children}
      {chevron ? <ChevronIcon className={styles.chevron} /> : null}
    </span>
  );
}
