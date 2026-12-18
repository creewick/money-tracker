import { Bars } from '../../charts/Bars';
import { extremeMonths } from '../../domain/year/extremeMonths';
import { sumYearWeekdays } from '../../domain/year/sumYearWeekdays';
import { weekdayTitle } from '../../domain/year/weekdayTitle';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import type { YearData } from './YearData';
import { WeekdaysValue } from './WeekdaysValue';

const LOOK = { id: 'weekdays', title: 'Дни недели', hue: 25, artShape: 'wide' } as const;

export function yearWeekdaysCard(data: YearData, onOpen: () => void): GlassCardProps {
  const totals = sumYearWeekdays(data.operations, data.categories, data.year);
  const found = extremeMonths(totals);
  const art = <Bars values={totals} tone="expense" tight />;
  if (found === null) return { ...LOOK, art, onOpen };
  const foot = `Меньше всего — ${weekdayTitle(found.bottom).toLowerCase()}`;
  return { ...LOOK, children: <WeekdaysValue top={found.top} />, art, foot, onOpen };
}
