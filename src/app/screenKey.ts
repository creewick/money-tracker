import type { Screen } from './Screen';

export function screenKey(screen: Screen): string {
  return Object.values(screen).join(':');
}
