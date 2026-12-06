import type { FoodBandPlan } from './FoodBandPlan';
import { GAUGE_SHAPE } from './GAUGE_SHAPE';

const WHOLE_DELIVERY = 0.999;
const NO_DELIVERY = 0.001;

export function foodBands(delivery: number): FoodBandPlan {
  const gap = GAUGE_SHAPE.bandGap;
  if (delivery >= WHOLE_DELIVERY)
    return { share: 1, gapAfterDelivery: 0, gapBeforeRestaurants: 0, cap: 'delivery' };
  if (delivery <= NO_DELIVERY)
    return { share: 0, gapAfterDelivery: gap, gapBeforeRestaurants: 0, cap: 'restaurants' };
  return { share: delivery, gapAfterDelivery: gap, gapBeforeRestaurants: gap, cap: 'restaurants' };
}
