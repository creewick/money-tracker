import { expensesChange } from '../../domain/year/expensesChange';
import { yearChangeSentence } from '../../domain/year/yearChangeSentence';
import { previousYear } from '../Year/previousYear';
import { yearCompareRows } from './yearCompareRows';
import type { YearShiftItem } from './YearShiftItem';
import { YearTrendBody } from './YearTrendBody';

type Props = { item: YearShiftItem; year: string };

export function YearShiftBody({ item, year }: Props): React.JSX.Element {
  const change = expensesChange(item.now, item.before) ?? 0;
  const sentence = yearChangeSentence(item.name, change, previousYear(year));
  const rows = yearCompareRows({ now: item.now, before: item.before, year });
  return <YearTrendBody sentence={sentence} rows={rows} />;
}
