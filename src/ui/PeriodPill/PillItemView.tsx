import type { PillItem } from './PillItem';
import styles from './PeriodPill.module.css';

export function PillItemView({ item }: { item: PillItem }): React.JSX.Element {
  return (
    <span className={styles.item} data-strong={item.strong}>
      {item.label}
    </span>
  );
}
