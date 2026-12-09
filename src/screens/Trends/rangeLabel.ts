import { PERIOD_DASH } from './TREND_TEXTS';

export function rangeLabel(cutDay: number, genitiveMonth: string): string {
  const days = cutDay > 1 ? `1${PERIOD_DASH}${String(cutDay)}` : '1';
  return `${days}${genitiveMonth}`;
}
