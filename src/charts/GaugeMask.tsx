import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import { gaugePoint } from './gaugePoint';
import { MASK_REGION } from './MASK_REGION';

const CUT_RADIUS = GAUGE_SHAPE.markRadius + GAUGE_SHAPE.markGap;

export function GaugeMask({ id, angle }: { id: string; angle: number }): React.JSX.Element {
  const { x, y } = gaugePoint(angle);
  return (
    <mask id={id} maskUnits="userSpaceOnUse" {...MASK_REGION}>
      <rect {...MASK_REGION} fill="white" />
      <circle cx={x} cy={y} r={CUT_RADIUS} fill="black" />
    </mask>
  );
}
