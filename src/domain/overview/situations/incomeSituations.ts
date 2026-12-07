import { addDays } from '../../dates/addDays';
import type { ForecastOperation } from '../../forecast/ForecastOperation';
import { formatAmount } from '../../format/formatAmount';
import { formatDayMonth } from '../../format/formatDayMonth';
import { prettyMerchantName } from '../../merchants/prettyMerchantName';
import { PAYDAY_RULES } from '../../payday/PAYDAY_RULES';
import { between } from '../between';
import type { Facts } from '../Facts';
import type { Match } from '../Match';
import { shortName } from '../shortName';
import type { Situation } from '../Situation';

const RULES = { recentDays: 3, share: 0.1 };

function leastOf(projected: Facts['projected']): number {
  return (projected?.income ?? 0) * RULES.share;
}

function isExtra(o: ForecastOperation): boolean {
  return o.kind === 'income' && o.categoryId !== PAYDAY_RULES.salaryCategoryId;
}

function extraIncome({ forecast, last, projected }: Facts): Match | null {
  const recent = between(forecast?.operations ?? [], addDays(last, 1 - RULES.recentDays), last);
  const least = leastOf(projected);
  const found = recent.find((o) => isExtra(o) && o.amount >= least);
  if (found === undefined || least <= 0) return null;
  const values = { дата: formatDayMonth(found.date), сумма: formatAmount(found.amount) };
  return { values: { ...values, источник: shortName(prettyMerchantName(found.name)) } };
}

export const incomeSituations: readonly Situation[] = [
  { id: 'extra-income', weight: 63, needsFresh: true, find: extraIncome },
];
