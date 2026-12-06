import type { TextItem } from '../../TextItem';
import type { TextLine } from '../../TextLine';
import type { ColumnStarts } from './ColumnStarts';
import { columnStartsOf } from './columnStartsOf';
import { isTableHeader } from './isTableHeader';

type FreedomTable = { columns: ColumnStarts; items: readonly TextItem[] };

export function findFreedomTable(lines: readonly TextLine[]): FreedomTable | null {
  const headerIndex = lines.findIndex(isTableHeader);
  const header = lines[headerIndex];
  if (header === undefined) return null;
  const body = lines.slice(headerIndex + 1).filter((line) => !isTableHeader(line));
  return { columns: columnStartsOf(header), items: body.flatMap((line) => line.items) };
}
