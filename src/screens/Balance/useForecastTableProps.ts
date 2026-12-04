import type { CategoryForecast } from '../../domain/forecast/CategoryForecast';
import { bindArg } from '../../ui/bindArg';
import type { BalanceViewProps } from './BalanceViewProps';
import type { ForecastTableProps } from './ForecastTableProps';
import { useForecastTableShared } from './useForecastTableShared';
import { useOpenFlows } from './useOpenFlows';

type Tables = ForecastTableProps[];

export function useForecastTableProps(view: BalanceViewProps, forecast: CategoryForecast): Tables {
  const { isOpen, toggle } = useOpenFlows();
  const shared = useForecastTableShared(view, forecast);
  const shown = forecast.lists.filter((list) => list.rows.length > 0);
  const flow = (kind: ForecastTableProps['list']['kind']) => ({
    open: isOpen(kind),
    onToggle: bindArg(toggle, kind),
  });
  return shown.map((list) => ({ ...shared, list, ...flow(list.kind) }));
}
