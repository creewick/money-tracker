import { ForecastRowFor } from './ForecastRowFor';
import type { ForecastTableProps } from './ForecastTableProps';

export function ForecastRows(props: ForecastTableProps): React.JSX.Element {
  const { list, past, categoryOf, onOpen } = props;
  const scale = Math.max(1, ...list.rows.map((row) => row.total));
  const look = { kind: list.kind, past, scale, categoryOf, onOpen };
  const rows = list.rows.map((row) => <ForecastRowFor key={row.categoryId} {...look} row={row} />);
  return <div>{rows}</div>;
}
