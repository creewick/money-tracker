import { NBSP } from '../../domain/format/NBSP';

export const TREND_CAPTIONS = {
  spending: 'Траты за месяц',
  count: 'Покупок за месяц',
  check: 'Средний чек',
} as const;

export const NOTHING_WORDS = { spending: 'нет трат', count: 'ни разу', check: 'нет трат' } as const;

export const STEADY_BADGE = `→${NBSP}стабильно`;
export const USUAL_LABEL = 'Обычно';
export const BIG_PURCHASE_TITLE = 'Крупная покупка';
export const NO_STATEMENTS = 'Загрузите выписки — здесь появится то, что меняется в ваших тратах.';
export const NOTHING_CHANGED =
  'Пока ничего заметно не изменилось. Тренды появляются, когда траты на что-то уходят от обычного на треть и больше; для сравнения нужны выписки хотя бы за два прошлых месяца.';
