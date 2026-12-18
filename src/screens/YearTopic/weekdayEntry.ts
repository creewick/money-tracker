import { weekdayTitle } from '../../domain/year/weekdayTitle';
import type { YearData } from '../Year/YearData';
import type { AmountEntry } from './AmountItem';
import { searchAction } from './searchAction';
import { weekdayChip } from './weekdayChip';

export function weekdayEntry(amount: number, day: number, data: YearData): AmountEntry {
  const onOpen = searchAction(data, [weekdayChip(data, day)]);
  const look = { color: 'blue', icon: 'calendar' } as const;
  return { key: String(day), label: weekdayTitle(day), amount, onOpen, ...look };
}
