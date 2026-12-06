import { budgetCardRecords } from '../../domain/summary/budgetCardRecords';
import { lastStatementDate } from '../../domain/summary/lastStatementDate';
import { buildTrends } from '../../domain/trends/buildTrends';
import { regularMerchantKeys } from '../../domain/trends/regularMerchantKeys';
import type { TrendsData } from '../../domain/trends/TrendsData';
import type { TrendsSource } from './TrendsSource';

export function trendsOfLedger(source: TrendsSource): TrendsData | null {
  const { accounts, data, categories, forecast } = source;
  if (data === null) return null;
  const ledger = { accounts, ...data };
  const records = budgetCardRecords(ledger, categories);
  const regularKeys = regularMerchantKeys(forecast?.model ?? null);
  return buildTrends({ records, categories, regularKeys, last: lastStatementDate(ledger) });
}
