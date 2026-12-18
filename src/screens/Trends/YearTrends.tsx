import { useYearSource } from '../Year/useYearSource';
import { TrendsBody } from './TrendsBody';
import { useTrendsCardContext } from './useTrendsCardContext';
import { yearTrendCards } from './yearTrendCards';

export function YearTrends({ year }: { year: string }): React.JSX.Element | null {
  const source = useYearSource();
  const ctx = useTrendsCardContext();
  if (source === null) return null;
  return <TrendsBody cards={yearTrendCards({ ...source, year }, ctx)} />;
}
