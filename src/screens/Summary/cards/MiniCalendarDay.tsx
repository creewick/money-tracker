import type { DayFlow } from '../../../domain/plans/scheduleDays';
import { MINI_CALENDAR } from './MINI_CALENDAR';
import styles from './PlannedCard.module.css';

type Props = {
  date: string;
  row: number;
  column: number;
  flow: DayFlow | undefined;
  today: string;
  index: number;
};

export function MiniCalendarDay(props: Props): React.JSX.Element {
  const { date, flow, today, index } = props;
  const { cell, step, radius: rx } = MINI_CALENDAR;
  const box = { x: props.column * step, y: props.row * step, width: cell, height: cell, rx };
  const state = { 'data-flow': flow, 'data-gone': date < today, 'data-today': date === today };
  return <rect className={styles.day} style={{ '--i': index }} {...box} {...state} />;
}
