import { prettyMerchantName } from '../merchants/prettyMerchantName';
import { roundMoney } from '../money/roundMoney';
import type { OperationRecord } from '../search/OperationRecord';
import { DEBT_CATEGORY_ID } from './DEBT_CATEGORY_ID';
import type { DebtBalance } from './DebtBalance';
import { debtKey } from './debtKey';

const emptyBalance = ({ operation }: OperationRecord): DebtBalance => ({
  key: debtKey(operation),
  name: prettyMerchantName(operation.merchant),
  amount: 0,
  merchantKeys: [],
});

function addRecord(balances: Map<string, DebtBalance>, record: OperationRecord): void {
  const { operation, merchantKey } = record;
  const base = balances.get(debtKey(operation)) ?? emptyBalance(record);
  const amount = roundMoney(base.amount - operation.amount);
  const merchantKeys = [...new Set([...base.merchantKeys, merchantKey])];
  balances.set(base.key, { ...base, amount, merchantKeys });
}

export function debtBalances(records: readonly OperationRecord[]): DebtBalance[] {
  const balances = new Map<string, DebtBalance>();
  records
    .filter((record) => record.categoryId === DEBT_CATEGORY_ID)
    .forEach((record) => {
      addRecord(balances, record);
    });
  const open = [...balances.values()].filter(({ amount }) => amount !== 0);
  return open.sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount));
}
