import { BarChart } from '../../charts/BarChart';
import type { DateSpan } from '../../domain/analytics/DateSpan';
import { bucketMarks } from '../../domain/periods/bucketMarks';
import type { ChartState } from './ChartState';
import type { OperationsData } from './OperationsData';
import { usePeriodBars } from './usePeriodBars';

type Props = { period: DateSpan; data: OperationsData; chart: ChartState };

export function PeriodChart({ period, data, chart }: Props): React.JSX.Element {
  const { buckets, values } = usePeriodBars(period, chart.mode, data.spentByDay);
  const selected = period.from === chart.period.from ? chart.selected : null;
  const chartData = {
    values,
    marks: bucketMarks(buckets, chart.mode),
    wideBars: chart.mode === 'week',
  };
  return <BarChart data={{ ...chartData, selected }} onPick={chart.setSelected} />;
}
