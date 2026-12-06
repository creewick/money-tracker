import { assemblePage } from './assemblePage';
import type { FreedomRow } from './FreedomRow';
import type { TableCell } from './TableCell';

type Assembly = { rows: readonly FreedomRow[]; carried: readonly TableCell[] };

export function assembleRows(cells: readonly TableCell[]): readonly FreedomRow[] {
  const pages = [...new Set(cells.map((cell) => cell.item.page))].sort((a, b) => a - b);
  const addPage = (assembly: Assembly, page: number): Assembly => {
    const onPage = cells.filter((cell) => cell.item.page === page);
    const next = assemblePage(onPage, assembly.carried);
    return { rows: [...assembly.rows, ...next.rows], carried: next.overflow };
  };
  return pages.reduce(addPage, { rows: [], carried: [] }).rows;
}
