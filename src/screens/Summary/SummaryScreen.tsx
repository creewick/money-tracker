import { CardList } from '../../ui/GlassCard/CardList';
import { Page } from '../../ui/Page/Page';
import { SummaryWithOverview } from './SummaryWithOverview';
import { useSummaryContent } from './useSummaryContent';

export function SummaryScreen(): React.JSX.Element {
  const content = useSummaryContent();
  if (content.editable) return <SummaryWithOverview {...content} />;
  return (
    <Page title="Сводка" snug>
      <CardList cards={content.cards} />
    </Page>
  );
}
