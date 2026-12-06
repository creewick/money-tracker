import type { MonthKind } from '../../domain/monthly/MonthKind';

type Look = { title: string; color: string; caption: string };

export const MONTH_LOOKS: Readonly<Record<MonthKind, Look>> = {
  income: { title: 'Доходы', color: 'var(--green)', caption: 'Доходы в среднем за месяц' },
  expense: { title: 'Расходы', color: 'var(--blue)', caption: 'Расходы в среднем за месяц' },
  net: { title: 'Баланс', color: 'var(--bal)', caption: 'Остаётся в среднем за месяц' },
};
