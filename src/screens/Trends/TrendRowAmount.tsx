import { CardValue } from '../../ui/GlassCard/CardValue';
import type { TrendRowData } from './TrendRowData';

export function TrendRowAmount({ row }: { row: TrendRowData }): React.JSX.Element {
  return (
    <CardValue unit={row.unit} dim={!row.current}>
      {row.value}
    </CardValue>
  );
}
