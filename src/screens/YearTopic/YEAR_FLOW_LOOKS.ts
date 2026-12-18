import type { YearFlow } from '../../domain/year/YearFlow';

type Look = { title: string; caption: string; color: string };

export const YEAR_FLOW_LOOKS: Readonly<Record<YearFlow, Look>> = {
  income: { title: 'Доходы', caption: 'Доходы за год', color: 'var(--green)' },
  expense: { title: 'Расходы', caption: 'Расходы за год', color: 'var(--blue)' },
};
