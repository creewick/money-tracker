import { BelowLine } from './BelowLine';
import type { CategoryGridProps } from './CategoryGridProps';
import { SlotCells } from './SlotCells';

type Props = {
  grid: CategoryGridProps;
  columns: number;
  expanded: boolean;
  onExpand: () => void;
};

export function CategoryCells(props: Props): React.JSX.Element {
  return (
    <>
      <SlotCells {...props} />
      <BelowLine {...props} />
    </>
  );
}
