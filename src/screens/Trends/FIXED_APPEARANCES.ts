import { TRENDS } from '../../domain/trends/TRENDS';
import type { TrendAppearance } from './TrendAppearance';

export const FIXED_APPEARANCES: Readonly<Record<string, TrendAppearance>> = {
  [TRENDS.total]: { name: 'Все расходы', color: 'blue', icon: 'wallet' },
  [TRENDS.income]: { name: 'Доходы', color: 'green', icon: 'briefcase' },
  [TRENDS.savings]: { name: 'Сбережения', color: 'teal', icon: 'piggy-bank' },
};

export const WEEKDAY_APPEARANCE: TrendAppearance = {
  name: 'Дни недели',
  color: 'violet',
  icon: 'calendar',
};
