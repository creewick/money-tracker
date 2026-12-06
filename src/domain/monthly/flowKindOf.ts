import type { FlowKind } from '../forecast/FlowKind';
import type { MonthKind } from './MonthKind';

export function flowKindOf(kind: MonthKind): FlowKind {
  return kind === 'income' ? 'income' : 'expense';
}
