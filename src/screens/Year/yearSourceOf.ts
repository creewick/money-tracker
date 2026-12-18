import type { MerchantSummary } from '../../domain/merchants/MerchantSummary';
import { budgetCardOperations } from '../../domain/summary/budgetCardOperations';
import { budgetCardRecords } from '../../domain/summary/budgetCardRecords';
import type { SummaryInput } from '../Summary/cards/SummaryInput';
import type { YearSource } from './YearSource';

export function yearSourceOf(
  input: SummaryInput,
  merchants: readonly MerchantSummary[],
): YearSource {
  const { ledger, categories, today, open, foodSettings } = input;
  const operations = budgetCardOperations(ledger);
  const records = budgetCardRecords(ledger, categories);
  return { operations, records, categories, merchants, foodSettings, today, open };
}
