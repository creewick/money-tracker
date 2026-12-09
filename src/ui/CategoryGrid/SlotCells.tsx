import { ADD_SLOT } from './ADD_SLOT';
import { CategoryCell } from './CategoryCell';
import type { CategoryGridProps } from './CategoryGridProps';
import { gridSlots } from './gridSlots';

type Props = {
  grid: CategoryGridProps;
  columns: number;
  expanded: boolean;
  onExpand: () => void;
};

export function SlotCells({ grid, columns, expanded, onExpand }: Props): React.JSX.Element {
  const all = grid.onAdd === undefined ? grid.items : [...grid.items, ADD_SLOT];
  const slots = expanded ? all : gridSlots(grid.items, grid.selected, columns);
  const cells = slots.map((id, index) => (
    <CategoryCell key={index} {...{ id, grid, onExpand }} appearing={index - columns} />
  ));
  return <>{cells}</>;
}
