import type { DateSpan } from '../../domain/analytics/DateSpan';

export type PeriodBars = { buckets: readonly DateSpan[]; values: readonly number[] };
