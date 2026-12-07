import type { FoodGaugeData } from '../domain/food/FoodGaugeData';
import { foodAngle } from './foodAngle';
import type { FoodColors } from '../ui/FoodColors';
import { foodBandStyle } from './foodBandStyle';
import { foodColorStyle } from './foodColorStyle';
import { FoodGaugeLayers } from './FoodGaugeLayers';
import { GaugeFrame } from './GaugeFrame';
import { gaugeRunKey } from './gaugeRunKey';
import { useGaugeRun } from './useGaugeRun';

type Props = { gauge: FoodGaugeData; colors: FoodColors };

export function FoodGauge({ gauge, colors }: Props): React.JSX.Element {
  const run = useGaugeRun(foodAngle(gauge.share));
  const extra = { ...foodBandStyle(gauge.delivery), ...foodColorStyle(colors) };
  return (
    <GaugeFrame key={gaugeRunKey(run)} run={run} extra={extra}>
      <FoodGaugeLayers gauge={gauge} run={run} />
    </GaugeFrame>
  );
}
