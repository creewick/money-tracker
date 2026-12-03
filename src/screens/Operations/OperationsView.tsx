import { Page } from '../../ui/Page/Page';
import { ChartSection } from './ChartSection';
import { FilterBar } from './FilterBar';
import { ListSection } from './ListSection';
import { ModeBar } from './ModeBar';
import type { OperationsData } from './OperationsData';
import { useOperationsView } from './useOperationsView';

export function OperationsView({ data }: { data: OperationsData }): React.JSX.Element {
  const view = useOperationsView(data);
  const controls = view.wide ? { start: <ModeBar {...view} />, end: <FilterBar {...view} /> } : {};
  return (
    <Page title="Операции" aside={<ChartSection {...view} />} {...controls}>
      <ListSection {...view} />
    </Page>
  );
}
