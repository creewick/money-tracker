export const TENGE_UNIT = '₸';
export const USUAL_LABEL = 'Обычно';
export const USUAL_FOR_MONTH = 'Обычно за месяц';
export const BIG_PURCHASE_TITLE = 'Крупная покупка';
export const PURCHASE_LABEL = 'Покупка';
export const PURCHASE_FORMS = ['покупка', 'покупки', 'покупок'] as const;
export const NOTHING_MARK = '';
export const PERCENT_PREPOSITION = 'на';
export const TIMES_PREPOSITION = 'в';

export const SENTENCE_SUBJECTS = {
  spending: 'Траты стали',
  count: 'Покупок стало',
  check: 'Средний чек стал',
  income: 'Доходы стали',
  savings: 'Сбережения стали',
  weekday: 'Траты стали',
} as const;

export const NOTHING_SENTENCES = {
  spending: 'Трат пока нет, хотя обычно они есть.',
  count: 'Покупок пока нет, хотя обычно они бывают.',
  check: 'Покупок пока нет, хотя обычно они бывают.',
  income: 'Доходов пока нет, хотя обычно они есть.',
  savings: 'Отложить пока нечего, хотя обычно получается.',
  weekday: 'Трат не было, хотя обычно в этот день недели они есть.',
} as const;

export const STEADY_SENTENCES = {
  spending: 'Траты стабильны: сейчас примерно как обычно.',
  count: 'Покупок примерно столько же, сколько обычно.',
  check: 'Средний чек примерно такой же, как обычно.',
  income: 'Доходы стабильны: сейчас примерно как обычно.',
  savings: 'Сбережения стабильны: сейчас примерно как обычно.',
  weekday: 'Траты примерно такие же, как обычно.',
} as const;

export const NOTHING_CHANGED =
  'Пока ничего заметно не изменилось. Тренды появляются, когда траты на что-то уходят от обычного на треть и больше; для сравнения нужны выписки хотя бы за два прошлых месяца.';
