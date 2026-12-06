import type { FoodGaugeData } from '../domain/food/FoodGaugeData';
import { FoodMark } from './FoodMark';
import { FoodMasked } from './FoodMasked';
import { GaugeMask } from './GaugeMask';
import type { GaugeRun } from './GaugeRun';
import { useGaugeMaskId } from './useGaugeMaskId';

type Props = { gauge: FoodGaugeData; run: GaugeRun };

export function FoodGaugeLayers({ gauge, run }: Props): React.JSX.Element {
  const id = useGaugeMaskId();
  return (
    <>
      <GaugeMask id={id} />
      <FoodMasked id={id} gauge={gauge} run={run} />
      <FoodMark run={run} />
    </>
  );
}
