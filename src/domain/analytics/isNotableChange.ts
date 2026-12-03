import type { SpendingChange } from './SpendingChange';

const MIN_DIFFERENCE = 3000;
const MIN_SHARE = 0.33;

export function isNotableChange({ current, usual }: SpendingChange, minShare = MIN_SHARE): boolean {
  const difference = Math.abs(current - usual);
  return difference >= MIN_DIFFERENCE && (usual === 0 || difference / usual >= minShare);
}
