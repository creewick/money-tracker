import { incomesOf } from './incomesOf';
import { purchasesOf } from './purchasesOf';
import { totalExpenses } from './totalExpenses';
import type { TrendSources } from './TrendSources';
import type { TrendsFrame } from './TrendsFrame';
import type { TrendsInput } from './TrendsInput';

export function sourcesOf(input: TrendsInput, frame: TrendsFrame): TrendSources {
  const { records, categories, hiddenMerchants, regularKeys } = input;
  const purchases = purchasesOf(records, categories, hiddenMerchants);
  const incomes = incomesOf(records, categories);
  const expenses = totalExpenses(records, categories);
  const operations = records.map((r) => r.operation);
  const regular = regularKeys;
  return { purchases, incomes, expenses, operations, categories, frame, regular };
}
