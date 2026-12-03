import type { TitleBarProps } from './TitleBarProps';
import styles from './TitleBar.module.css';

type Props = Omit<TitleBarProps, 'accessory'>;

export function TitleRow({ title, start, end }: Props): React.JSX.Element {
  return (
    <div className={styles.titleRow}>
      <div className={styles.start}>{start}</div>
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.end}>{end}</div>
    </div>
  );
}
