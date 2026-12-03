import { categoryOf } from '../categories/categoryOf';
import { daysBetween } from '../dates/daysBetween';
import { monthOf } from '../dates/monthOf';
import { plural } from '../format/plural';
import type { SpendingInput } from '../analytics/SpendingInput';
import { UNSORTED_CATEGORY_IDS } from '../periods/UNSORTED_CATEGORY_IDS';

const STALE_DAYS = 3;
const DAYS = ['день', 'дня', 'дней'] as const;
const OPERATIONS = ['операция', 'операции', 'операций'] as const;

type Input = SpendingInput & { lastStatement: string | null };

export function operationsVerdict(input: Input): string {
  if (input.lastStatement === null) return 'Загрузите выписку по карте';
  const days = daysBetween(input.lastStatement, input.today);
  if (days >= STALE_DAYS) return `Выписка не обновлялась ${String(days)} ${plural(days, DAYS)}`;
  const unsorted = unsortedThisMonth(input);
  if (unsorted === 0) return 'Все операции разобраны';
  return `Разобрать: ${String(unsorted)} ${plural(unsorted, OPERATIONS)}`;
}

function unsortedThisMonth({ operations, categories, today }: SpendingInput): number {
  const month = monthOf(today);
  return operations.filter(
    (o) => monthOf(o.date) === month && UNSORTED_CATEGORY_IDS.has(categoryOf(o, categories)),
  ).length;
}
