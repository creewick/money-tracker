import { hapticSelection } from '../telegram/hapticSelection';
import type { BalanceTarget } from './BalanceTarget';
import { nearestPointDate } from './nearestPointDate';
import { pointerX } from './pointerX';

export function pickBalanceAt(target: BalanceTarget, clientX: number, toggle: boolean): void {
  const date = pickedDate(target, clientX);
  const same = date === target.data.selected;
  if (date === null || (toggle && same)) target.onPick(null);
  else if (!same) choose(target, date);
}

function pickedDate(target: BalanceTarget, clientX: number): string | null {
  const x = pointerX(target, clientX);
  return x === null || target.geo === null
    ? null
    : nearestPointDate(target.data.points, target.geo, x);
}

function choose(target: BalanceTarget, date: string): void {
  hapticSelection();
  target.onPick(date);
}
