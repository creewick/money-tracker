import { use } from 'react';
import { useDemoLedger } from '../../../state/useDemoLedger';
import { ChosenOverview } from './ChosenOverview';
import { PeriodFactsContext } from './PeriodFactsContext';
import { PeriodOverview } from './PeriodOverview';
import { WelcomeOverview } from './WelcomeOverview';

export function SummaryOverview({ editing }: { editing: boolean }): React.JSX.Element {
  const facts = use(PeriodFactsContext);
  if (useDemoLedger() !== null) return <WelcomeOverview />;
  if (facts !== null) return <PeriodOverview facts={facts} editing={editing} />;
  return <ChosenOverview editing={editing} />;
}
