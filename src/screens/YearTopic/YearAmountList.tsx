import type { AmountEntry } from './AmountItem';
import { amountItems } from './amountItems';
import { YearAmountRow } from './YearAmountRow';
import styles from '../Categories/Categories.module.css';

export function YearAmountList({
  entries,
}: {
  entries: readonly AmountEntry[];
}): React.JSX.Element {
  const rows = amountItems(entries).map((item) => <YearAmountRow key={item.key} item={item} />);
  return <div className={styles.list}>{rows}</div>;
}
