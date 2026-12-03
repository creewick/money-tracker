import { Segmented } from '../../ui/Segmented/Segmented';
import { MODE_OPTIONS } from './MODE_OPTIONS';
import type { ViewProps } from './ViewProps';

export function ModeBar({ chart, wide }: ViewProps): React.JSX.Element {
  const modes = { label: 'Период', options: MODE_OPTIONS, value: chart.mode, compact: wide };
  return <Segmented {...modes} onChange={chart.setMode} />;
}
