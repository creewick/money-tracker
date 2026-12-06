import { CardList } from '../../ui/GlassCard/CardList';
import { Page } from '../../ui/Page/Page';
import { EditableSummary } from './edit/EditableSummary';
import { useSummaryContent } from './useSummaryContent';

export function SummaryScreen(): React.JSX.Element {
  const content = useSummaryContent();
  if (content.editable) return <EditableSummary entries={content.entries} />;
  return (
    <Page title="Сводка" snug>
      <CardList cards={content.cards} />
    </Page>
  );
}
