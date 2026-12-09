import { cellProps } from './cellProps';
import type { CategoryGridProps } from './CategoryGridProps';
import { slotClick } from './slotClick';
import { slotContent } from './slotContent';
import { SwapLayers } from './SwapLayers';
import { usePick } from './usePick';

type Props = { id: string; grid: CategoryGridProps; onExpand: () => void; appearing: number };

export function CategoryCell({ onExpand, ...cell }: Props): React.JSX.Element {
  const { tapped, pick } = usePick(cell.grid.onSelect, cell.id);
  const onClick = slotClick(cell.id, { onExpand, onAdd: cell.grid.onAdd, pick });
  const content = <SwapLayers id={cell.id} render={slotContent(cell.grid)} />;
  return (
    <button {...cellProps({ ...cell, tapped })} {...{ onClick }}>
      {content}
    </button>
  );
}
