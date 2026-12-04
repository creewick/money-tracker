import type { FlowKind } from './FlowKind';
import type { ForecastOperation } from './ForecastOperation';
import type { RecurringPayment } from './RecurringPayment';

type Draft = {
  date: string;
  amount: number;
  merchantKey?: string;
  categoryId?: string;
  kind?: FlowKind;
};

export function forecastOperation(draft: Draft): ForecastOperation {
  const kind = draft.kind ?? (draft.amount < 0 ? 'expense' : 'income');
  const categoryId = draft.categoryId ?? (kind === 'expense' ? 'groceries' : 'salary');
  return { merchantKey: 'TEST SHOP', name: 'TEST SHOP', categoryId, kind, ...draft };
}

export function monthly(
  months: readonly string[],
  day: string,
  draft: Omit<Draft, 'date'>,
): ForecastOperation[] {
  return months.map((month) => forecastOperation({ ...draft, date: `${month}-${day}` }));
}

export const SIX_MONTHS = [
  '2026-01',
  '2026-02',
  '2026-03',
  '2026-04',
  '2026-05',
  '2026-06',
] as const;

type Occurrence = { day: number; amount: number; paid?: readonly string[] };

export function recurringPayment(
  occurrences: readonly Occurrence[],
  categoryId = 'home',
): RecurringPayment {
  return {
    merchantKey: 'TEST SHOP',
    name: 'TEST SHOP',
    categoryId,
    kind: 'expense',
    operations: [],
    occurrences: occurrences.map(({ day, amount, paid = [] }) => ({
      day,
      amount,
      varies: false,
      paid: new Set(paid),
    })),
  };
}
