import { daysBetween } from '../../../domain/dates/daysBetween';
import { formatDayMonth } from '../../../domain/format/formatDayMonth';
import { plural } from '../../../domain/format/plural';

const DAYS = ['день', 'дня', 'дней'] as const;

type Freshness = { value: string; unit?: string; caption: string };

export function freshness(last: string, today: string): Freshness {
  const lag = daysBetween(last, today);
  if (lag <= 1) return { value: 'ОК', caption: `выписка по ${formatDayMonth(last)}` };
  return { value: String(lag), unit: plural(lag, DAYS), caption: 'с последней выписки' };
}
