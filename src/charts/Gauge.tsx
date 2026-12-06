import { GaugeFrame } from './GaugeFrame';
import { GaugeLayers } from './GaugeLayers';
import { gaugeRunKey } from './gaugeRunKey';
import { shareAngle } from './shareAngle';
import { useGaugeRun } from './useGaugeRun';

type Props = { share: number; forecastShare?: number | undefined };

export function Gauge({ share, forecastShare }: Props): React.JSX.Element {
  const run = useGaugeRun(shareAngle(share));
  return (
    <GaugeFrame key={gaugeRunKey(run)} run={run}>
      <GaugeLayers run={run} forecastShare={forecastShare} />
    </GaugeFrame>
  );
}
