import { EmptySummary } from './EmptySummary';
import { SummaryWithOverview } from './SummaryWithOverview';
import { useSummaryContent } from './useSummaryContent';

export function SummaryScreen(): React.JSX.Element {
  const content = useSummaryContent();
  return content === null ? <EmptySummary /> : <SummaryWithOverview {...content} />;
}
