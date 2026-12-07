import { welcomeOverview } from '../../../domain/overview/welcomeOverview';
import { useDemoLedger } from '../../../state/useDemoLedger';
import { currentTelegramUser } from '../../../telegram/currentTelegramUser';
import { ChosenOverview } from './ChosenOverview';
import { OverviewBlock } from './OverviewBlock';

export function SummaryOverview({ editing }: { editing: boolean }): React.JSX.Element {
  if (useDemoLedger() === null) return <ChosenOverview editing={editing} />;
  const welcome = welcomeOverview(currentTelegramUser()?.firstName ?? '');
  return <OverviewBlock overview={welcome} editing={false} hidden={false} />;
}
