import type { ReactNode } from 'react';
import { ChevronIcon } from '../icons/ChevronIcon';
import { PlusIcon } from '../icons/PlusIcon';
import { ADD_SLOT } from './ADD_SLOT';
import type { CategoryGridProps } from './CategoryGridProps';
import { EXPAND_SLOT } from './EXPAND_SLOT';
import { isChosen } from './isChosen';
import styles from './CategoryGrid.module.css';

export function slotContent(grid: CategoryGridProps): (id: string) => ReactNode {
  return (id) => {
    if (id === ADD_SLOT) return <span className={styles.add}>{<PlusIcon />}</span>;
    if (id === EXPAND_SLOT) return <ChevronIcon className={styles.arrow} />;
    return grid.render(id, isChosen(grid, id));
  };
}
