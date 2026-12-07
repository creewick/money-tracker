import { CategoryCell } from './CategoryCell';
import type { CategoryGridProps } from './CategoryGridProps';
import { gridSlots } from './gridSlots';

type Props = {
  grid: CategoryGridProps;
  columns: number;
  expanded: boolean;
  onExpand: () => void;
};

export function CategoryCells({ grid, columns, expanded, onExpand }: Props): React.JSX.Element {
  const slots = expanded ? grid.items : gridSlots(grid.items, grid.selected, columns);
  const cells = slots.map((id, index) => (
    <CategoryCell key={index} {...{ id, grid, onExpand }} appearing={index - columns} />
  ));
  return <>{cells}</>;
}
