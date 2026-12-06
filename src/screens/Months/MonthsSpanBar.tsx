import { Segmented } from '../../ui/Segmented/Segmented';
import type { MonthsViewProps } from './MonthsViewProps';
import { SPAN_OPTIONS } from './SPAN_OPTIONS';

export function MonthsSpanBar({ span, setSpan, wide }: MonthsViewProps): React.JSX.Element {
  const modes = { label: 'Период', options: SPAN_OPTIONS, value: span, compact: wide };
  return <Segmented {...modes} onChange={setSpan} />;
}
