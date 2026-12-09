import { BelowLineCell } from './BelowLineCell';
import type { CategoryGridProps } from './CategoryGridProps';
import styles from './CategoryGrid.module.css';

type Props = { grid: CategoryGridProps; columns: number; expanded: boolean };

export function BelowLine({ grid, columns, expanded }: Props): React.JSX.Element | null {
  const ids = grid.below ?? [];
  if (!expanded || ids.length === 0) return null;
  const start = grid.items.length - columns;
  const cells = ids.map((id, index) => (
    <BelowLineCell key={id} {...{ id, grid }} appearing={start + index} />
  ));
  return <div className={styles.belowLine}>{cells}</div>;
}
