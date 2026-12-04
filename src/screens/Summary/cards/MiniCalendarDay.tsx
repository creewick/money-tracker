import type { DayFlow } from '../../../domain/plans/scheduleDays';
import { MINI_CALENDAR } from './MINI_CALENDAR';
import styles from './PlannedCard.module.css';

type Props = {
  date: string;
  row: number;
  column: number;
  flow: DayFlow | undefined;
  today: string;
};

export function MiniCalendarDay({ date, row, column, flow, today }: Props): React.JSX.Element {
  const { cell, step, radius } = MINI_CALENDAR;
  const box = { x: column * step, y: row * step, width: cell, height: cell, rx: radius };
  const state = { 'data-flow': flow, 'data-gone': date < today, 'data-today': date === today };
  return <rect className={styles.day} {...box} {...state} />;
}
