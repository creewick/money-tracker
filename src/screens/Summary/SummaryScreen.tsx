import { CardList } from '../../ui/GlassCard/CardList';
import { Page } from '../../ui/Page/Page';
import { SUMMARY_PREVIEW_CARDS } from './summaryPreviewCards';

export function SummaryScreen(): React.JSX.Element {
  return (
    <Page title="Сводка">
      <CardList cards={SUMMARY_PREVIEW_CARDS} />
    </Page>
  );
}
