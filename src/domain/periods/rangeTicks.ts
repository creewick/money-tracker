import { NICE_STEPS } from './NICE_STEPS';

const TICK_COUNT = 3;
const DECIMAL = 10;
const MIN_SPREAD = 1;
const PAD_SHARE = 0.05;

export function rangeTicks(low: number, high: number): number[] {
  const [lo, hi] = spread(low, high);
  const step = niceStep((hi - lo) / TICK_COUNT);
  const first = Math.floor(lo / step);
  const count = Math.ceil(hi / step) - first;
  return Array.from({ length: count + 1 }, (_, index) => (first + index) * step);
}

function spread(low: number, high: number): [number, number] {
  if (high - low >= MIN_SPREAD) return [low, high];
  const pad = (value: number): number => Math.max(MIN_SPREAD, Math.abs(value) * PAD_SHARE);
  return [low - pad(low), high + pad(high)];
}

function niceStep(raw: number): number {
  const power = DECIMAL ** Math.floor(Math.log10(raw));
  return (NICE_STEPS.find((nice) => raw / power <= nice) ?? DECIMAL) * power;
}
