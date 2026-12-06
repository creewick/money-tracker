import type { FlowKind } from '../forecast/FlowKind';
import type { MonthData } from './MonthData';

type Totals = { fact: number; rest: number };

export function flowTotals({ categories }: MonthData, kind: FlowKind): Totals {
  const list = categories.lists.find((candidate) => candidate.kind === kind);
  const fact = list?.fact ?? 0;
  return { fact, rest: Math.max(0, (list?.total ?? 0) - fact) };
}
