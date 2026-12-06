import type { FlowKind } from '../forecast/FlowKind';
import type { MonthData } from './MonthData';

export function categoryTotals({ categories }: MonthData, kind: FlowKind): Map<string, number> {
  const list = categories.lists.find((candidate) => candidate.kind === kind);
  return new Map((list?.rows ?? []).map((row) => [row.categoryId, row.total]));
}
