import { Page } from '../../ui/Page/Page';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { OperationsView } from './OperationsView';
import { useOperationsData } from './useOperationsData';

export function OperationsScreen(): React.JSX.Element {
  const data = useOperationsData();
  if (data !== null) return <OperationsView data={data} />;
  return <Page title="Операции">{<Placeholder text="Операций пока нет" />}</Page>;
}
