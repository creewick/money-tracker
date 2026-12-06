import type { MonthData } from './MonthData';
import type { MonthKind } from './MonthKind';
import { monthBarOf } from './monthBarOf';
import { monthBarTotal } from './monthBarTotal';

export function averageMonth(page: readonly MonthData[], kind: MonthKind): number | null {
  const finished = page.filter((data) => data.has && data.past);
  const used = finished.length > 0 ? finished : page.filter((data) => data.has);
  if (used.length === 0) return null;
  const totals = used.map((data) => monthBarTotal(monthBarOf(data, kind)));
  return totals.reduce((sum, total) => sum + total, 0) / used.length;
}
