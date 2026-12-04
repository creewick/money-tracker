import { forecastBalances } from '../forecast/forecastBalances';
import { lastStatementDate } from '../summary/lastStatementDate';
import { balanceHistory } from './balanceHistory';
import type { BalanceTimeline } from './BalanceTimeline';
import type { BalanceTimelineInput } from './BalanceTimelineInput';

type Input = BalanceTimelineInput;

export function buildBalanceTimeline({ ledger, model, end }: Input): BalanceTimeline | null {
  const last = lastStatementDate(ledger);
  if (last === null) return null;
  const history = balanceHistory(ledger, last);
  const start = { date: last, value: history.get(last) ?? 0 };
  const forecast = forecastBalances({ model, start, to: end });
  const first = [...history.keys()][0] ?? last;
  const future = new Map(forecast.map((d) => [d.date, d.value]));
  return { first, last, end: forecast.at(-1)?.date ?? last, history, forecast: future };
}
