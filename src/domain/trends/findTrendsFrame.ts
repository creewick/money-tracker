import { addMonths } from '../dates/addMonths';
import { dateParts } from '../dates/dateParts';
import { monthOf } from '../dates/monthOf';
import type { OperationRecord } from '../search/OperationRecord';
import { measureCoverage } from './measureCoverage';
import { TRENDS } from './TRENDS';
import type { TrendsFrame } from './TrendsFrame';

type Records = readonly OperationRecord[];

export function findTrendsFrame(records: Records, last: string | null): TrendsFrame | null {
  if (last === null) return null;
  const months = new Set(records.map((r) => monthOf(r.operation.date)));
  const month = reportMonth(records, monthOf(last), months);
  const coverage = measureCoverage(records, month);
  if (coverage === null) return null;
  const history = earlierMonths(month).filter((m) => months.has(m));
  const { to: lastDate, days: coveredDays } = coverage;
  return { month, cutDay: dateParts(lastDate).day, coveredDays, lastDate, history };
}

function earlierMonths(month: string): string[] {
  const back = Array.from({ length: TRENDS.historyMonths }, (_, i) => addMonths(month, -(i + 1)));
  return back.reverse();
}

function reportMonth(records: Records, month: string, months: ReadonlySet<string>): string {
  const before = addMonths(month, -1);
  const young = (measureCoverage(records, month)?.days ?? 0) < TRENDS.minDays;
  return young && months.has(before) ? before : month;
}
