import type { BigPurchase } from '../../domain/trends/BigPurchase';
import { yearBigRows } from './yearBigRows';
import { yearBigSentence } from './yearBigSentence';
import { YearTrendBody } from './YearTrendBody';

type Props = { big: BigPurchase; name: string; year: string };

export function YearBigPurchaseBody({ big, name, year }: Props): React.JSX.Element {
  return <YearTrendBody sentence={yearBigSentence(big, name)} rows={yearBigRows(big, year)} />;
}
