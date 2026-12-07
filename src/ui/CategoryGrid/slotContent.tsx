import type { ReactNode } from 'react';
import { ChevronIcon } from '../icons/ChevronIcon';
import type { CategoryGridProps } from './CategoryGridProps';
import { EXPAND_SLOT } from './EXPAND_SLOT';
import styles from './CategoryGrid.module.css';

export function slotContent(grid: CategoryGridProps): (id: string) => ReactNode {
  return (id) => {
    if (id === EXPAND_SLOT) return <ChevronIcon className={styles.arrow} />;
    return grid.render(id, id === grid.selected);
  };
}
