import { hiddenMerchantKeys } from '../../domain/merchants/hiddenMerchantKeys';
import { budgetCardRecords } from '../../domain/summary/budgetCardRecords';
import { regularMerchantKeys } from '../../domain/trends/regularMerchantKeys';
import type { TrendsInput } from '../../domain/trends/TrendsInput';
import type { LedgerData } from '../../state/LedgerData';
import type { TrendsSource } from './TrendsSource';
import { trendsLastOf } from './trendsLastOf';

export function trendsInputOf(source: TrendsSource, data: LedgerData): TrendsInput {
  const { accounts, categories, forecast, merchants, month } = source;
  const ledger = { accounts, ...data };
  const records = budgetCardRecords(ledger, categories);
  const regularKeys = regularMerchantKeys(forecast?.model ?? null);
  const [hiddenMerchants, last] = [hiddenMerchantKeys(merchants), trendsLastOf(ledger, month)];
  return { records, categories, regularKeys, hiddenMerchants, last };
}
