import { foodAngle } from './foodAngle';
import { FoodUsualDot } from './FoodUsualDot';
import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import type { GaugeRun } from './GaugeRun';

type Props = { usual: number | null; run: GaugeRun };

export function FoodUsualMark({ usual, run }: Props): React.JSX.Element | null {
  if (usual === null) return null;
  const angle = foodAngle(usual);
  if (Math.abs(angle - run.to) <= GAUGE_SHAPE.usualMarkHidesWithin) return null;
  return <FoodUsualDot angle={angle} run={run} />;
}
