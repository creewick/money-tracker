import type { CSSProperties } from 'react';

const BASE_SECONDS = 0.13;
const SECONDS_STEP = 0.02;
const DELAY_STEP = 0.05;
const TIME_VARIANTS = 3;
const DELAY_VARIANTS = 4;

export function shakeStyle(index: number): CSSProperties {
  return {
    '--shake-time': `${String(BASE_SECONDS + (index % TIME_VARIANTS) * SECONDS_STEP)}s`,
    '--shake-delay': `${String(-(index % DELAY_VARIANTS) * DELAY_STEP)}s`,
  };
}
