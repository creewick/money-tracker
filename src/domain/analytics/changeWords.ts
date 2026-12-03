import { NBSP } from '../format/NBSP';
import { plural } from '../format/plural';
import type { ChangePhrase } from './ChangePhrase';
import type { SpendingChange } from './SpendingChange';

const PERCENT = 100;
const TIMES_FROM = 2;
const TIMES = ['раз', 'раза', 'раз'] as const;

export function changeWords({ current, usual }: SpendingChange): ChangePhrase {
  const more = current > usual;
  const ratio = more ? current / usual : usual / current;
  if (ratio >= TIMES_FROM) return timesWords(Math.round(ratio), more);
  const percent = String(Math.round(Math.abs(current / usual - 1) * PERCENT));
  const long = `на${NBSP}${percent}% ${more ? 'больше' : 'меньше'}`;
  return { long, short: `${more ? '+' : '−'}${percent}%` };
}

function timesWords(times: number, more: boolean): ChangePhrase {
  const count = String(times);
  const long = `в${NBSP}${count}${NBSP}${plural(times, TIMES)} ${more ? 'больше' : 'меньше'}`;
  return { long, short: `${more ? '×' : '÷'}${count}` };
}
