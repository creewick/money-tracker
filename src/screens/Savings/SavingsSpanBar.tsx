import { Segmented } from '../../ui/Segmented/Segmented';
import { SPAN_OPTIONS } from '../Months/SPAN_OPTIONS';
import type { SavingsViewProps } from './SavingsViewProps';

export function SavingsSpanBar({ span, setSpan, wide }: SavingsViewProps): React.JSX.Element {
  const modes = { label: 'Период', options: SPAN_OPTIONS, value: span, compact: wide };
  return <Segmented {...modes} onChange={setSpan} />;
}
