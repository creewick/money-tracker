import type { SummaryContent } from './SummaryContent';
import { YearBody } from './YearBody';

export function yearBodyOf(content: SummaryContent): React.JSX.Element | null {
  return content.choice.period.kind === 'year' ? <YearBody {...content} /> : null;
}
