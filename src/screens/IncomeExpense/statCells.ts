import { dateParts } from '../../domain/dates/dateParts';
import { formatAmount } from '../../domain/format/formatAmount';
import { formatSignedAmount } from '../../domain/format/formatSignedAmount';
import type { MonthTotals } from '../../domain/summary/MonthTotals';
import type { CellLook } from './CellLook';
import type { IncomeExpenseView } from './IncomeExpenseView';
import type { StatCellData } from './StatCellData';

const INCOME: CellLook = { label: 'Доходы', color: 'var(--green)', kind: 'income' };
const EXPENSES: CellLook = { label: 'Расходы', color: 'var(--blue)', kind: 'expense' };
const BALANCE: CellLook = { label: 'Баланс', color: 'var(--bal)', kind: 'net' };
const PER_DAY: CellLook = { label: 'В день', color: 'var(--blue)', kind: null };
const NO_VALUE = '—';

export function statCells(view: IncomeExpenseView): StatCellData[] {
  const { totals, projection } = view;
  return [
    cellOf(INCOME, formatAmount, [totals.income, projection?.income]),
    cellOf(EXPENSES, formatAmount, [totals.expenses, projection?.expenses]),
    cellOf(BALANCE, formatSignedAmount, [netOf(totals), projection && netOf(projection)]),
    perDayCell(view),
  ];
}

function netOf({ income, expenses }: MonthTotals): number {
  return income - expenses;
}

type Pair = readonly [number, number | null | undefined];

function cellOf(
  look: CellLook,
  show: (value: number) => string,
  [value, forecast]: Pair,
): StatCellData {
  const sub = forecast === undefined || forecast === null ? '' : `Прогноз: ${show(forecast)}`;
  return { ...look, value: show(value), sub };
}

function perDayCell({ totals, today, usualDaily }: IncomeExpenseView): StatCellData {
  const value =
    totals.expenses > 0 ? formatAmount(totals.expenses / dateParts(today).day) : NO_VALUE;
  const sub = usualDaily === null ? '' : `Обычно: ${formatAmount(usualDaily)}`;
  return { ...PER_DAY, value, sub };
}
