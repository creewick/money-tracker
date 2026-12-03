import type { BarChartLayer } from './BarChartLayer';
import { MarkLabel } from './MarkLabel';

export function BarChartMarks({ data, geo }: BarChartLayer): React.JSX.Element {
  const marks = data.marks.map((mark, index) =>
    mark === null ? null : <MarkLabel key={index} mark={mark} index={index} geo={geo} />,
  );
  return <g>{marks}</g>;
}
