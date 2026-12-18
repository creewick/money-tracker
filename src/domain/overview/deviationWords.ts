import { NBSP } from '../format/NBSP';
import { plural } from '../format/plural';
import { OVERVIEW_RULES } from './OVERVIEW_RULES';

const TIMES_FROM = 2;
const TIMES = ['раз', 'раза', 'раз'] as const;
const DEFAULTS = ['выше', 'ниже'] as const;

type Directions = readonly [up: string, down: string];

export function deviationWords(percent: number, words: Directions = DEFAULTS): string {
  const direction = percent > 0 ? words[0] : words[1];
  const factor = factorOf(percent);
  if (!Number.isFinite(factor) || factor < TIMES_FROM) return percentWords(percent, direction);
  const times = Math.round(factor);
  return `в${NBSP}${String(times)}${NBSP}${plural(times, TIMES)} ${direction}`;
}

function factorOf(percent: number): number {
  const ratio = 1 + percent / OVERVIEW_RULES.percent;
  return ratio >= 1 ? ratio : 1 / ratio;
}

function percentWords(percent: number, direction: string): string {
  return `на${NBSP}${String(Math.abs(percent))}${NBSP}% ${direction}`;
}
