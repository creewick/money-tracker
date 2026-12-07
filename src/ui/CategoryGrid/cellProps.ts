import type { CSSProperties } from 'react';
import type { CategoryGridProps } from './CategoryGridProps';
import { slotState } from './slotState';
import styles from './CategoryGrid.module.css';

type Input = { id: string; grid: CategoryGridProps; appearing: number; tapped: boolean };

export function cellProps({
  id,
  grid,
  appearing,
  tapped,
}: Input): React.ButtonHTMLAttributes<HTMLButtonElement> {
  const style: CSSProperties = { '--appear-order': appearing };
  const look = { 'data-tapped': tapped, 'data-appearing': appearing >= 0, style };
  return { type: 'button', className: styles.cell, ...slotState(id, grid), ...look };
}
