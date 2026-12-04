import type { BalanceViewProps } from './BalanceViewProps';
import { ForecastHeader } from './ForecastHeader';
import { ForecastTable } from './ForecastTable';
import { useForecastColumnWidth } from './useForecastColumnWidth';
import { useForecastLists } from './useForecastLists';
import { useForecastTableProps } from './useForecastTableProps';
import styles from './Balance.module.css';

export function ForecastTables(props: BalanceViewProps): React.JSX.Element | null {
  const forecast = useForecastLists(props);
  const tables = useForecastTableProps(props, forecast);
  const width = `${String(useForecastColumnWidth(forecast.lists))}px`;
  if (tables.length === 0) return null;
  const groups = tables.map((table) => <ForecastTable key={table.list.kind} {...table} />);
  const section = { className: styles.tables, style: { '--aw': width } };
  return <section {...section}>{[<ForecastHeader key="h" />, ...groups]}</section>;
}
