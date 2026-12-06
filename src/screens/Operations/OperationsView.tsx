import { Page } from '../../ui/Page/Page';
import { ListSection } from './ListSection';
import type { OperationsData } from './OperationsData';
import { operationsPageSlots } from './operationsPageSlots';
import { useOperationsView } from './useOperationsView';

export function OperationsView({ data }: { data: OperationsData }): React.JSX.Element {
  const view = useOperationsView(data);
  return (
    <Page title="Операции" {...operationsPageSlots(view)}>
      <ListSection {...view} />
    </Page>
  );
}
