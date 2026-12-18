import { welcomeOverview } from '../../../domain/overview/welcomeOverview';
import { currentTelegramUser } from '../../../telegram/currentTelegramUser';
import { OverviewBlock } from './OverviewBlock';

export function WelcomeOverview(): React.JSX.Element {
  const welcome = welcomeOverview(currentTelegramUser()?.firstName ?? '');
  return <OverviewBlock overview={welcome} editing={false} hidden={false} />;
}
