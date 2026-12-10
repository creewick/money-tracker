import { incomesOf } from './incomesOf';
import { purchasesOf } from './purchasesOf';
import type { TrendSources } from './TrendSources';
import type { TrendsFrame } from './TrendsFrame';
import type { TrendsInput } from './TrendsInput';

export function sourcesOf(input: TrendsInput, frame: TrendsFrame): TrendSources {
  const { records, categories, hiddenMerchants, regularKeys } = input;
  const purchases = purchasesOf(records, categories, hiddenMerchants);
  const incomes = incomesOf(records, categories);
  const operations = records.map((r) => r.operation);
  return { purchases, incomes, operations, categories, frame, regular: regularKeys };
}
