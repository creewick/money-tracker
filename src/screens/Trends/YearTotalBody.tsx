import { expensesChange } from '../../domain/year/expensesChange';
import { yearChangeSentence } from '../../domain/year/yearChangeSentence';
import { previousYear } from '../Year/previousYear';
import type { TotalsPair } from './TotalsPair';
import { yearCompareRows } from './yearCompareRows';
import { YearTrendBody } from './YearTrendBody';

type Props = { subject: string; pair: TotalsPair; year: string };

export function YearTotalBody({ subject, pair, year }: Props): React.JSX.Element {
  const change = expensesChange(pair.now, pair.before) ?? 0;
  const sentence = yearChangeSentence(subject, change, previousYear(year));
  return <YearTrendBody sentence={sentence} rows={yearCompareRows({ ...pair, year })} />;
}
