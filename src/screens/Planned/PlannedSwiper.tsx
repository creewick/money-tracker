import { plannedMonths } from '../../domain/plans/plannedMonths';
import { MonthSwiper } from '../../ui/MonthSwiper/MonthSwiper';
import { CalendarMonth } from './CalendarMonth';
import type { PlannedProps } from './PlannedProps';

export function PlannedSwiper(props: PlannedProps): React.JSX.Element {
  const { input, view, onView } = props;
  const page = (month: string): React.JSX.Element => <CalendarMonth {...props} month={month} />;
  const select = (month: string): void => {
    onView({ month, day: null });
  };
  const months = plannedMonths(input.today);
  return <MonthSwiper months={months} selected={view.month} onSelect={select} page={page} />;
}
