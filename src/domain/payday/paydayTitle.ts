import { DAY_FORMS } from '../format/DAY_FORMS';
import { NBSP } from '../format/NBSP';
import { plural } from '../format/plural';

const NEAR_TITLES = ['Зарплата сегодня', 'Зарплата уже завтра', 'Зарплата послезавтра'];

export function paydayTitle(days: number): string {
  return NEAR_TITLES[days] ?? `Зарплата через ${String(days)}${NBSP}${plural(days, DAY_FORMS)}`;
}
