import { NBSP } from '../format/NBSP';
import type { MonthTotals } from '../summary/MonthTotals';

const PERCENT = 100;

export function yearVerdict({ income, expenses }: MonthTotals): string | null {
  if (income <= 0) return null;
  const percent = Math.round((Math.abs(income - expenses) / income) * PERCENT);
  return `${income >= expenses ? 'В плюсе' : 'В минусе'} на${NBSP}${String(percent)}%`;
}
