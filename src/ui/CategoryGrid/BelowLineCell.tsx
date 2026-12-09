import { cellProps } from './cellProps';
import type { CategoryGridProps } from './CategoryGridProps';
import { slotContent } from './slotContent';
import { SwapLayers } from './SwapLayers';
import { usePick } from './usePick';
import styles from './CategoryGrid.module.css';

const CLASS_NAME = `${styles.cell ?? ''} ${styles.belowCell ?? ''}`;

type Props = { id: string; grid: CategoryGridProps; appearing: number };

export function BelowLineCell({ id, grid, appearing }: Props): React.JSX.Element {
  const { tapped, pick } = usePick(grid.onSelect, id);
  const attributes = cellProps({ id, grid, appearing, tapped });
  return (
    <button {...attributes} className={CLASS_NAME} onClick={pick}>
      <SwapLayers id={id} render={slotContent(grid)} />
      {grid.label(id)}
    </button>
  );
}
