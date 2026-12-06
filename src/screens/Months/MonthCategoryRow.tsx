import type { Category } from '../../domain/categories/Category';
import type { CategoryMonthRow } from '../../domain/monthly/CategoryMonthRow';
import { bindArg } from '../../ui/bindArg';
import { IconChip } from '../../ui/IconChip/IconChip';
import { CategorySpark } from './CategorySpark';
import { MonthRowFigures } from './MonthRowFigures';
import styles from './Months.module.css';

type Props = {
  row: CategoryMonthRow;
  category: Category;
  look: { focus: number; color: string };
  onOpen: (category: Category) => void;
};

export function MonthCategoryRow({ row, category, look, onOpen }: Props): React.JSX.Element {
  return (
    <button type="button" className={styles.row} onClick={bindArg(onOpen, category)}>
      <IconChip color={category.color} icon={category.icon} solid />
      <span className={styles.name}>{category.name}</span>
      <MonthRowFigures row={row} />
      <CategorySpark values={row.values} {...look} />
    </button>
  );
}
