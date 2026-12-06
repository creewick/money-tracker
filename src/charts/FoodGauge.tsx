import type { FoodGaugeData } from '../domain/food/FoodGaugeData';
import { foodAngle } from './foodAngle';
import { foodBandStyle } from './foodBandStyle';
import { FoodGaugeLayers } from './FoodGaugeLayers';
import { GaugeFrame } from './GaugeFrame';
import { gaugeRunKey } from './gaugeRunKey';
import { useGaugeRun } from './useGaugeRun';

export function FoodGauge({ gauge }: { gauge: FoodGaugeData }): React.JSX.Element {
  const run = useGaugeRun(foodAngle(gauge.share));
  return (
    <GaugeFrame key={gaugeRunKey(run)} run={run} extra={foodBandStyle(gauge.delivery)}>
      <FoodGaugeLayers gauge={gauge} run={run} />
    </GaugeFrame>
  );
}
