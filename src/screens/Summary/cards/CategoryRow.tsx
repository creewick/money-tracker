import type { Category } from '../../../domain/categories/Category';
import { formatAmount } from '../../../domain/format/formatAmount';
import { NBSP } from '../../../domain/format/NBSP';
import { IconChip } from '../../../ui/IconChip/IconChip';
import styles from './OperationsFoot.module.css';

type Props = { category: Category; amount: number; percent: number };

export function CategoryRow({ category, amount, percent }: Props): React.JSX.Element {
  return (
    <div className={styles.line}>
      <IconChip color={category.color} icon={category.icon} solid />
      <span className={styles.title}>{category.name}</span>
      <span className={styles.percent}>{`${String(percent)}%`}</span>
      <span className={styles.amount}>{`${formatAmount(amount)}${NBSP}₸`}</span>
    </div>
  );
}
