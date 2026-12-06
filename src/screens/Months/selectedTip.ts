import { describeMonth } from '../../domain/monthly/describeMonth';
import type { MonthData } from '../../domain/monthly/MonthData';
import type { MonthTip } from '../../domain/monthly/MonthTip';
import type { MonthsViewProps } from './MonthsViewProps';

export function selectedTip(
  { selected, kind }: MonthsViewProps,
  months: readonly MonthData[],
): MonthTip | null {
  const picked = selected === null ? undefined : months[selected];
  return picked?.has === true ? describeMonth(picked, kind) : null;
}
