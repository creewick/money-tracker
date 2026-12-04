import type { Category } from '../../domain/categories/Category';
import type { CategoryForecastRow } from '../../domain/forecast/CategoryForecastRow';
import type { FlowKind } from '../../domain/forecast/FlowKind';
import { bindArg } from '../../ui/bindArg';
import { IconChip } from '../../ui/IconChip/IconChip';
import { ForecastFigures } from './ForecastFigures';
import styles from './Balance.module.css';

type Props = {
  row: CategoryForecastRow;
  category: Category;
  kind: FlowKind;
  past: boolean;
  scale: number;
  onOpen: (category: Category) => void;
};

export function ForecastCategoryRow(props: Props): React.JSX.Element {
  const { row, category, onOpen } = props;
  return (
    <button type="button" className={styles.row} onClick={bindArg(onOpen, category)}>
      <IconChip color={category.color} icon={category.icon} solid />
      <span className={styles.name}>{category.name}</span>
      <ForecastFigures {...props} fact={row.fact} total={row.total} />
    </button>
  );
}
