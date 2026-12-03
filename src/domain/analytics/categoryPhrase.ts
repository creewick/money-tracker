import { NBSP } from '../format/NBSP';
import { changeWords } from './changeWords';
import type { ChangePhrase } from './ChangePhrase';
import type { SpendingChange } from './SpendingChange';

export function categoryPhrase(name: string, change: SpendingChange): ChangePhrase {
  if (change.usual === 0) return firstTime(name);
  if (change.current === 0) return noneYet(name);
  const words = changeWords(change);
  return { long: `${name} — ${words.long} обычного`, short: `${name}: ${words.short}` };
}

function firstTime(name: string): ChangePhrase {
  return { long: `${name} — впервые за${NBSP}последние месяцы`, short: `${name}: впервые` };
}

function noneYet(name: string): ChangePhrase {
  return {
    long: `${name} — в${NBSP}этом месяце ни${NBSP}одной траты`,
    short: `${name}: 0${NBSP}₸`,
  };
}
