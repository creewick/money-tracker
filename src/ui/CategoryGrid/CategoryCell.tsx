import { cellProps } from './cellProps';
import type { CategoryGridProps } from './CategoryGridProps';
import { EXPAND_SLOT } from './EXPAND_SLOT';
import { slotContent } from './slotContent';
import { SwapLayers } from './SwapLayers';
import { usePick } from './usePick';

type Props = { id: string; grid: CategoryGridProps; onExpand: () => void; appearing: number };

export function CategoryCell({ onExpand, ...cell }: Props): React.JSX.Element {
  const { tapped, pick } = usePick(cell.grid.onSelect, cell.id);
  const onClick = cell.id === EXPAND_SLOT ? onExpand : pick;
  const content = <SwapLayers id={cell.id} render={slotContent(cell.grid)} />;
  return (
    <button {...cellProps({ ...cell, tapped })} {...{ onClick }}>
      {content}
    </button>
  );
}
