import { Gauge } from '../../charts/Gauge';
import { forecastGaugeShare } from '../Summary/cards/forecastGaugeShare';
import { gaugeShare } from '../Summary/cards/gaugeShare';
import type { IncomeExpenseView } from './IncomeExpenseView';

export function HeroGauge({ totals, projection }: IncomeExpenseView): React.JSX.Element {
  return (
    <Gauge share={gaugeShare(totals)} forecastShare={forecastGaugeShare(totals, projection)} />
  );
}
