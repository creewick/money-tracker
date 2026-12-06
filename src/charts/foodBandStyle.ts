import type { CSSProperties } from 'react';
import { foodBands } from './foodBands';

export function foodBandStyle(delivery: number): CSSProperties {
  const plan = foodBands(delivery);
  return {
    '--share': plan.share,
    '--gap-after': plan.gapAfterDelivery,
    '--gap-before': plan.gapBeforeRestaurants,
  };
}
