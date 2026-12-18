import { formatAmount } from '../../domain/format/formatAmount';
import { formatSignedAmount } from '../../domain/format/formatSignedAmount';
import { averageMonthly } from '../Year/averageMonthly';
import type { CellLook } from '../IncomeExpense/CellLook';
import type { StatCellData } from '../IncomeExpense/StatCellData';
import type { YearFigures } from '../Year/YearFigures';

const INCOME: CellLook = { label: 'Доходы', color: 'var(--green)', kind: 'income' };
const EXPENSES: CellLook = { label: 'Расходы', color: 'var(--blue)', kind: 'expense' };
const BALANCE: CellLook = { label: 'Баланс', color: 'var(--bal)', kind: 'net' };
const PER_MONTH: CellLook = { label: 'В месяц', color: 'var(--blue)', kind: null };

export function yearTotalsCells({ totals, months }: YearFigures): StatCellData[] {
  const perMonth = formatAmount(averageMonthly(months, (month) => month.expenses));
  return [
    { ...INCOME, value: formatAmount(totals.income), sub: '' },
    { ...EXPENSES, value: formatAmount(totals.expenses), sub: '' },
    { ...BALANCE, value: formatSignedAmount(totals.income - totals.expenses), sub: '' },
    { ...PER_MONTH, value: perMonth, sub: '' },
  ];
}
