import { TrendsBody } from './TrendsBody';
import { useTrendCards } from './useTrendCards';

export function TrendsMonthBody(): React.JSX.Element {
  return <TrendsBody cards={useTrendCards()} />;
}
