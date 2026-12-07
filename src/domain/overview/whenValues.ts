import { daysBetween } from '../dates/daysBetween';
import { formatDayMonth } from '../format/formatDayMonth';
import type { Values } from './Values';

export function whenValues(today: string, date: string): Values {
  const days = daysBetween(today, date);
  if (days === 0) return { Когда: 'Сегодня', когда: 'сегодня' };
  if (days === 1) return { Когда: 'Завтра', когда: 'завтра' };
  return { Когда: formatDayMonth(date), когда: formatDayMonth(date) };
}
