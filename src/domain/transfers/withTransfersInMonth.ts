import type { CardMonth } from '../ledger/CardMonth';
import { roundMoney } from '../money/roundMoney';
import { assignOperationKeys } from '../statement/assignOperationKeys';
import { monthOf } from '../dates/monthOf';
import type { MissingTransfer } from './MissingTransfer';

type Month = { month: string; data: CardMonth };

const LOOK = { type: 'own_out', merchant: 'Пополнение депозита', note: '' } as const;

export function withTransfersInMonth(
  { month, data }: Month,
  transfers: readonly MissingTransfer[],
): CardMonth {
  const own = transfers.filter((t) => monthOf(t.date) === month);
  const added = assignOperationKeys(own.map(({ date, amount }) => ({ ...LOOK, date, amount })));
  const operations = [...data.operations, ...added].sort((a, b) => b.date.localeCompare(a.date));
  return { ...data, operations, balances: data.balances.map(raisedBy(transfers)) };
}

function raisedBy(transfers: readonly MissingTransfer[]) {
  return ({ date, value }: { date: string; value: number }) => {
    const later = transfers.filter((t) => t.date > date).reduce((sum, t) => sum - t.amount, 0);
    return { date, value: roundMoney(value + later) };
  };
}
