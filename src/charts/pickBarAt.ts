import { hapticSelection } from '../telegram/hapticSelection';
import { barIndexAt } from './barIndexAt';
import type { BarTarget } from './BarTarget';

export function pickBarAt(target: BarTarget, clientX: number, toggle: boolean): void {
  const element = target.ref.current;
  if (element === null || target.geo === null) return;
  const index = barIndexAt({ element, geo: target.geo, count: target.data.values.length }, clientX);
  if (toggle && index === target.data.selected) target.onPick(null);
  else if (index !== target.data.selected) choose(target, index);
}

function choose(target: BarTarget, index: number): void {
  hapticSelection();
  target.onPick(index);
}
