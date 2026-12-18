import type { PillItem } from './PillItem';
import { PillItemView } from './PillItemView';
import styles from './PeriodPill.module.css';

export function PillItems({ items }: { items: readonly PillItem[] }): React.JSX.Element {
  const views = items.map((item) => <PillItemView key={item.key} item={item} />);
  return (
    <>
      <span className={styles.spacer} />
      {views}
      <span className={styles.spacer} />
    </>
  );
}
