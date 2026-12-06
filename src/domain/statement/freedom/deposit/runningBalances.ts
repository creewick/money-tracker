import { roundMoney } from '../../../money/roundMoney';

type Row = { date: string; amount: number };
type Running = { date: string; balanceAfter: number };

export function runningBalances(opening: number, rows: readonly Row[]): Running[] {
  const ordered = [...rows].sort((a, b) => a.date.localeCompare(b.date));
  return ordered.reduce<Running[]>((done, { date, amount }) => {
    const before = done.at(-1)?.balanceAfter ?? opening;
    return [...done, { date, balanceAfter: roundMoney(before + amount) }];
  }, []);
}
