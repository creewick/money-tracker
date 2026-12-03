import { useMemo } from 'react';
import type { DateSpan } from '../../domain/analytics/DateSpan';
import { bucketTotals } from '../../domain/periods/bucketTotals';
import type { ChartMode } from '../../domain/periods/ChartMode';
import { periodBuckets } from '../../domain/periods/periodBuckets';
import type { PeriodBars } from './PeriodBars';

type ByDay = ReadonlyMap<string, number>;

export function usePeriodBars(period: DateSpan, mode: ChartMode, byDay: ByDay): PeriodBars {
  return useMemo(() => {
    const buckets = periodBuckets(period, mode);
    return { buckets, values: bucketTotals(buckets, byDay) };
  }, [period, mode, byDay]);
}
