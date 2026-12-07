import type { DatedValue } from '../dates/DatedValue';

type Debits = readonly { date: string; amount: number }[];

const moveKey = (date: string, value: number): string => `${date}|${String(value)}`;

export function unmatchedTopUps<T extends DatedValue>(top: readonly T[], debits: Debits): T[] {
  const free = debits.map((debit) => moveKey(debit.date, -debit.amount));
  return top.filter(({ date, value }) => {
    const index = free.indexOf(moveKey(date, value));
    if (index >= 0) free.splice(index, 1);
    return index < 0;
  });
}
