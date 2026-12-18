import { EmptySummary } from './EmptySummary';
import { SummaryByPeriod } from './SummaryByPeriod';
import { useSummaryContent } from './useSummaryContent';

export function SummaryScreen(): React.JSX.Element {
  const content = useSummaryContent();
  return content === null ? <EmptySummary /> : <SummaryByPeriod {...content} />;
}
