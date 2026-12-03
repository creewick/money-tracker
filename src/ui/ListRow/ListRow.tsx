import type { ReactNode } from 'react';
import styles from './ListRow.module.css';

type Props = {
  icon?: ReactNode;
  title: string;
  value?: string;
  tone?: 'accent' | 'danger';
  onClick: () => void;
};

export function ListRow(props: Props): React.JSX.Element {
  return (
    <button type="button" className={styles.row} data-tone={props.tone} onClick={props.onClick}>
      {props.icon}
      <span className={styles.title}>{props.title}</span>
      {props.value === undefined ? null : <span className={styles.value}>{props.value}</span>}
    </button>
  );
}
