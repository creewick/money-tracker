import { monthOf } from '../dates/monthOf';
import { formatMoney } from '../format/formatMoney';
import type { CategoryAmount } from '../summary/CategoryAmount';
import { sumCategoryExpenses } from '../summary/sumCategoryExpenses';
import { categoryName } from './categoryName';
import type { ChangePhrase } from './ChangePhrase';
import { shareWords } from './shareWords';
import type { SpendingInput } from './SpendingInput';

const PERCENT = 100;
const NOTHING_YET: ChangePhrase = { long: 'Трат пока нет', short: 'Трат пока нет' };

export function firstLookVerdict(input: SpendingInput): ChangePhrase {
  const rows = sumCategoryExpenses({ ...input, month: monthOf(input.today) });
  const total = rows.reduce((sum, row) => sum + row.amount, 0);
  const top = rows[0];
  if (top === undefined || total === 0) return NOTHING_YET;
  return leaderPhrase(input, top, total);
}

function leaderPhrase(input: SpendingInput, top: CategoryAmount, total: number): ChangePhrase {
  const share = top.amount / total;
  const words = shareWords(share);
  const spent = `Потрачено ${formatMoney(total)}`;
  if (words === null) return { long: spent, short: spent };
  const name = categoryName(input.categories, top.categoryId);
  return { long: `${name} — ${words}`, short: `${name}: ${String(Math.round(share * PERCENT))}%` };
}
