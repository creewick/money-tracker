import type { FreedomRow } from './FreedomRow';
import type { TableCell } from './TableCell';

export type PageRows = { rows: readonly FreedomRow[]; overflow: readonly TableCell[] };
