import type { BandSpan } from './BandSpan';
import { GAUGE_SHAPE } from './GAUGE_SHAPE';

const WHOLE_DELIVERY = 0.999;
const NO_DELIVERY = 0.001;

export type FoodBands = { delivery: BandSpan; restaurants: BandSpan };

export function foodBands(angle: number, delivery: number): FoodBands {
  const end = GAUGE_SHAPE.sweep;
  const split = angle + (end - angle) * delivery;
  const gap = GAUGE_SHAPE.bandGap;
  const onlyDelivery = delivery >= WHOLE_DELIVERY;
  return {
    delivery: { from: angle, to: onlyDelivery ? end : split - gap, round: onlyDelivery },
    restaurants: { from: delivery <= NO_DELIVERY ? angle : split + gap, to: end, round: true },
  };
}
