import { foodAngle } from './foodAngle';
import { FoodMark } from './FoodMark';
import { GAUGE_SHAPE } from './GAUGE_SHAPE';

type Props = { usual: number | null; target: number };

export function FoodUsualMark({ usual, target }: Props): React.JSX.Element | null {
  if (usual === null) return null;
  const angle = foodAngle(usual);
  if (Math.abs(angle - target) <= GAUGE_SHAPE.usualMarkHidesWithin) return null;
  return <FoodMark angle={angle} usual />;
}
