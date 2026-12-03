import type { ReactNode } from 'react';
import styles from './Section.module.css';

type Props = { title: string; action?: ReactNode };

export function SectionHeader({ title, action }: Props): React.JSX.Element {
  return (
    <div className={styles.header}>
      <h2 className={styles.title}>{title}</h2>
      {action}
    </div>
  );
}
