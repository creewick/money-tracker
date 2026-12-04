import { findSeries } from './findSeries';
import type { ForecastOperation } from './ForecastOperation';
import type { HistoryMonths } from './HistoryMonths';
import { isFrequentMerchant } from './isFrequentMerchant';
import { latestOperation } from './latestOperation';
import type { RecurringPayment } from './RecurringPayment';
import type { RecurringSeries } from './RecurringSeries';

type Operations = readonly ForecastOperation[];

type Found = RecurringPayment | null;

export function detectRecurringPayment(ops: Operations, months: HistoryMonths): Found {
  const latest = latestOperation(ops);
  if (latest === null || isFrequentMerchant(ops, months.full)) return null;
  const series = findSeries(ops, months).sort((a, b) => a.occurrence.day - b.occurrence.day);
  return series.length === 0 ? null : paymentOf(latest, series);
}

function paymentOf(
  latest: ForecastOperation,
  series: readonly RecurringSeries[],
): RecurringPayment {
  const { merchantKey, name, categoryId, kind } = latest;
  const found = seriesParts(series);
  return { merchantKey, name, categoryId, kind, ...found };
}

function seriesParts(
  series: readonly RecurringSeries[],
): Pick<RecurringPayment, 'occurrences' | 'operations'> {
  return {
    occurrences: series.map((s) => s.occurrence),
    operations: series.flatMap((s) => s.operations),
  };
}
