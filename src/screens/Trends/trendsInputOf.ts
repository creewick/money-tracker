import { hiddenMerchantKeys } from '../../domain/merchants/hiddenMerchantKeys';
import { budgetCardRecords } from '../../domain/summary/budgetCardRecords';
import { lastStatementDate } from '../../domain/summary/lastStatementDate';
import { regularMerchantKeys } from '../../domain/trends/regularMerchantKeys';
import type { TrendsInput } from '../../domain/trends/TrendsInput';
import type { LedgerData } from '../../state/LedgerData';
import type { TrendsSource } from './TrendsSource';

export function trendsInputOf(source: TrendsSource, data: LedgerData): TrendsInput {
  const { accounts, categories, forecast, merchants } = source;
  const ledger = { accounts, ...data };
  const records = budgetCardRecords(ledger, categories);
  const regularKeys = regularMerchantKeys(forecast?.model ?? null);
  const [hiddenMerchants, last] = [hiddenMerchantKeys(merchants), lastStatementDate(ledger)];
  return { records, categories, regularKeys, hiddenMerchants, last };
}
