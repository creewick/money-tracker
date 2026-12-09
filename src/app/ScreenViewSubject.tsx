import { MerchantScreen } from '../screens/Merchant/MerchantScreen';
import { SubjectTrendsScreen } from '../screens/SubjectTrends/SubjectTrendsScreen';
import type { Screen } from './Screen';

type Props = { screen: Extract<Screen, { name: 'merchant' | 'subjectTrends' }> };

export function ScreenViewSubject({ screen }: Props): React.JSX.Element {
  if (screen.name === 'merchant') return <MerchantScreen merchantKey={screen.merchantKey} />;
  return <SubjectTrendsScreen subject={screen.subject} />;
}
