import type { FoodMarkSides } from './FoodMarkSides';
import type { GaugeRun } from './GaugeRun';
import { crossingSeconds } from './crossingSeconds';
import { foodSideOf } from './foodSideOf';

export function findFoodMarkSides(run: GaugeRun): FoodMarkSides {
  const [first, last] = [foodSideOf(run.from), foodSideOf(run.to)];
  return { first, last, cross: first === last ? null : crossingSeconds(run, 0) };
}
