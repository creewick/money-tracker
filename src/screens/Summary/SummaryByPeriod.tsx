import type { SummaryContent } from './SummaryContent';
import { SummaryWithOverview } from './SummaryWithOverview';
import { YearSummary } from './YearSummary';

export function SummaryByPeriod(content: SummaryContent): React.JSX.Element {
  if (content.choice.period.kind === 'year') return <YearSummary {...content} />;
  return <SummaryWithOverview {...content} />;
}
