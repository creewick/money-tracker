import type { ReactNode } from 'react';
import { cx } from '../cx';
import styles from './Section.module.css';

type Props = { title: string; action?: ReactNode; small: boolean };

export function SectionHeader({ title, action, small }: Props): React.JSX.Element {
  return (
    <div className={cx(styles.header, small && styles.smallHeader)}>
      <h2 className={cx(styles.title, small && styles.smallTitle)}>{title}</h2>
      {action}
    </div>
  );
}
