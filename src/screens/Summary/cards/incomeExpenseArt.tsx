import { Gauge } from '../../../charts/Gauge';
import type { MonthTotals } from '../../../domain/summary/MonthTotals';
import { forecastGaugeShare } from './forecastGaugeShare';
import { gaugeShare } from './gaugeShare';

export function incomeExpenseArt(
  totals: MonthTotals,
  projection: MonthTotals | null,
): React.JSX.Element {
  return (
    <Gauge share={gaugeShare(totals)} forecastShare={forecastGaugeShare(totals, projection)} />
  );
}
