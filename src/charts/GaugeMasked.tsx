import { GaugeArcs } from './GaugeArcs';
import { GaugeForecastMark } from './GaugeForecastMark';
import type { GaugeRun } from './GaugeRun';

type Props = { id: string; run: GaugeRun; forecastShare: number | undefined };

export function GaugeMasked({ id, run, forecastShare }: Props): React.JSX.Element {
  return (
    <g mask={`url(#${id})`}>
      <GaugeArcs />
      <GaugeForecastMark share={forecastShare} run={run} />
    </g>
  );
}
