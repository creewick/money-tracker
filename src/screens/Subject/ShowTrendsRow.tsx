import { ListRow } from '../../ui/ListRow/ListRow';
import { useShowTrends } from './useShowTrends';

export function ShowTrendsRow({ subject }: { subject: string }): React.JSX.Element {
  return <ListRow title="Показать тренды" tone="accent" onClick={useShowTrends(subject)} />;
}
