import { NICE_STEPS } from './NICE_STEPS';

const TICK_COUNT = 3;
const DECIMAL = 10;

export function niceTicks(max: number): number[] {
  const raw = Math.max(max, 1) / TICK_COUNT;
  const power = DECIMAL ** Math.floor(Math.log10(raw));
  const step = (NICE_STEPS.find((nice) => raw / power <= nice) ?? DECIMAL) * power;
  const count = Math.ceil(Math.max(max, 1) / step);
  return Array.from({ length: count + 1 }, (_, index) => index * step);
}
