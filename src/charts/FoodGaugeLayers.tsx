import type { FoodGaugeData } from '../domain/food/FoodGaugeData';
import { FoodMark } from './FoodMark';
import { FoodMasked } from './FoodMasked';
import { GaugeMask } from './GaugeMask';
import { useGaugeMaskId } from './useGaugeMaskId';

type Props = { gauge: FoodGaugeData; angle: number; target: number };

export function FoodGaugeLayers({ gauge, angle, target }: Props): React.JSX.Element {
  const id = useGaugeMaskId();
  return (
    <>
      <GaugeMask id={id} angle={angle} />
      <FoodMasked id={id} gauge={gauge} angle={angle} target={target} />
      <FoodMark angle={angle} />
    </>
  );
}
