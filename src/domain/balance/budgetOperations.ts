import type { Category } from '../categories/Category';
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

/** Доходы и расходы счетов бюджета: карт и, процентами, депозитов. */
export function budgetOperations({ ledger, records, categories }: Source): ForecastOperation[] {
  const accountIds = new Set(budgetAccounts(ledger).map((account) => account.id));
  return forecastOperations({ records, categories, accountIds });
}
