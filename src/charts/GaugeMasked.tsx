import { GaugeArcs } from './GaugeArcs';
import { GaugeForecastMark } from './GaugeForecastMark';

type Props = { id: string; angle: number; forecastShare: number | undefined; revealed: boolean };

export function GaugeMasked({ id, angle, forecastShare, revealed }: Props): React.JSX.Element {
  return (
    <g mask={`url(#${id})`}>
      <GaugeArcs angle={angle} />
      <GaugeForecastMark share={forecastShare} revealed={revealed} />
    </g>
  );
}
