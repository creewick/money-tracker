import { NBSP } from '../format/NBSP';
import { MINUTE_MS } from './MINUTE_MS';

export function formatLockoutWait(remaining: number): string {
  return `Попробуйте через ${String(Math.ceil(remaining / MINUTE_MS))}${NBSP}мин`;
}
