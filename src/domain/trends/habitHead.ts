import type { HabitView } from './HabitView';
import type { TrendKind } from './Trend';
import type { TrendHead } from './TrendHead';

export function habitHead(kind: TrendKind, categoryId: string, view: HabitView): TrendHead {
  return { kind, categoryId, month: view.month, cutDay: view.cutDay };
}
