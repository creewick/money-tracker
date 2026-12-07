import { CategoryCells } from './CategoryCells';
import type { CategoryGridProps } from './CategoryGridProps';
import { useExpandableGrid } from './useExpandableGrid';
import styles from './CategoryGrid.module.css';

export function CategoryGrid(props: CategoryGridProps): React.JSX.Element {
  const { ref, width, ...cells } = useExpandableGrid();
  const measured = width > 0 ? <CategoryCells grid={props} {...cells} /> : null;
  return (
    <div ref={ref} className={styles.grid}>
      {measured}
    </div>
  );
}
