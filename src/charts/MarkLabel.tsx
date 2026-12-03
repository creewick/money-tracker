import type { BucketMark } from '../domain/periods/BucketMark';
import type { BarChartGeometry } from './BarChartGeometry';
import { MarkDivider } from './MarkDivider';
import styles from './barChart.module.css';

const LABEL_BOTTOM = 7;
const LABEL_INSET = 4;

type Props = { mark: BucketMark; index: number; geo: BarChartGeometry };

export function MarkLabel({ mark, index, geo }: Props): React.JSX.Element {
  const x = geo.slot * index;
  const showDivider = !mark.centered && index > 0;
  return (
    <>
      {showDivider ? <MarkDivider x={x} height={geo.height} /> : null}
      <text {...labelPlace(mark, x, geo)}>{mark.text}</text>
    </>
  );
}

function labelPlace(mark: BucketMark, x: number, geo: BarChartGeometry): object {
  const y = geo.height - LABEL_BOTTOM;
  const place = mark.centered
    ? { x: x + geo.slot / 2, textAnchor: 'middle' }
    : { x: x + LABEL_INSET };
  return { className: styles.label, y, ...place };
}
