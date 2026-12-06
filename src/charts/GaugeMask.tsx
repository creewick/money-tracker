import { GAUGE_CUT_SHAPE } from './GAUGE_CUT_SHAPE';
import { GaugeTurn } from './GaugeTurn';
import { MASK_REGION } from './MASK_REGION';

export function GaugeMask({ id }: { id: string }): React.JSX.Element {
  return (
    <mask id={id} maskUnits="userSpaceOnUse" {...MASK_REGION}>
      <rect {...MASK_REGION} fill="white" />
      <GaugeTurn>
        <circle {...GAUGE_CUT_SHAPE} fill="black" />
      </GaugeTurn>
    </mask>
  );
}
