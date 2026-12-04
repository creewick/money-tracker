import type { Category } from '../categories/Category';
import { depositInterestOperations } from '../forecast/depositInterestOperations';
import type { ForecastOperation } from '../forecast/ForecastOperation';
import { forecastOperations } from '../forecast/forecastOperations';
import type { OperationRecord } from '../search/OperationRecord';
import { budgetAccounts } from '../summary/budgetAccounts';
import type { Ledger } from '../summary/Ledger';

type Source = {
  ledger: Ledger;
  records: readonly OperationRecord[];
  categories: readonly Category[];
};

export function budgetOperations({ ledger, records, categories }: Source): ForecastOperation[] {
  const accountIds = new Set(budgetAccounts(ledger, 'card').map((account) => account.id));
  const cards = forecastOperations({ records, categories, accountIds });
  return [...cards, ...depositInterestOperations(ledger)];
}
