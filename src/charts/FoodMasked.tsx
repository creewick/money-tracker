import type { FoodGaugeData } from '../domain/food/FoodGaugeData';
import { FoodArcs } from './FoodArcs';
import { FoodUsualMark } from './FoodUsualMark';
import type { GaugeRun } from './GaugeRun';

type Props = { id: string; gauge: FoodGaugeData; run: GaugeRun };

export function FoodMasked({ id, gauge, run }: Props): React.JSX.Element {
  return (
    <g mask={`url(#${id})`}>
      <FoodArcs delivery={gauge.delivery} />
      <FoodUsualMark usual={gauge.usual} run={run} />
    </g>
  );
}
