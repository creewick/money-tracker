import { MINUTE_MS } from './MINUTE_MS';
import { PASSCODE } from './PASSCODE';

export function lockoutDelay(failures: number): number {
  const steps = PASSCODE.lockoutStepsMinutes;
  const step = failures - PASSCODE.freeFailures - 1;
  if (step < 0) return 0;
  return (steps[Math.min(step, steps.length - 1)] ?? 0) * MINUTE_MS;
}
