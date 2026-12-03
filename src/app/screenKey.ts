import type { Screen } from './Screen';

export function screenKey(screen: Screen, depth: number): string {
  return `${String(depth)}:${JSON.stringify(screen)}`;
}
