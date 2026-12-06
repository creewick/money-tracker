import type { FoodGaugeData } from '../domain/food/FoodGaugeData';
import { FoodArcs } from './FoodArcs';
import { FoodUsualMark } from './FoodUsualMark';

type Props = { id: string; gauge: FoodGaugeData; angle: number; target: number };

export function FoodMasked({ id, gauge, angle, target }: Props): React.JSX.Element {
  return (
    <g mask={`url(#${id})`}>
      <FoodArcs angle={angle} delivery={gauge.delivery} />
      <FoodUsualMark usual={gauge.usual} target={target} />
    </g>
  );
}
