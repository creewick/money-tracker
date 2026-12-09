import type { Trend } from '../../domain/trends/Trend';
import { TrendRowList } from './TrendRowList';
import { buildTrendRows } from './buildTrendRows';

export function TrendRows({ trend }: { trend: Trend }): React.JSX.Element {
  return <TrendRowList rows={buildTrendRows(trend)} />;
}
