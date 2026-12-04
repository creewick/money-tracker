import type { BalanceTarget } from './BalanceTarget';

export function pointerX(target: BalanceTarget, clientX: number): number | null {
  const element = target.ref.current;
  if (element === null || target.geo === null) return null;
  return clientX - element.getBoundingClientRect().left;
}
