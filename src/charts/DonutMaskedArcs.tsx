import { DonutArcs } from './DonutArcs';
import type { DonutSegment } from './DonutSegment';
import { DonutSweepMask } from './DonutSweepMask';
import { useSvgId } from './useSvgId';

type Props = { segments: readonly DonutSegment[] };

export function DonutMaskedArcs({ segments }: Props): React.JSX.Element {
  const maskId = useSvgId('donut-sweep');
  return (
    <>
      <DonutSweepMask id={maskId} />
      <g mask={`url(#${maskId})`}>{<DonutArcs segments={segments} />}</g>
    </>
  );
}
