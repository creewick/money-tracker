import { foodMonth } from '../../food/foodMonth';
import { foodTotal } from '../../food/foodTotal';
import { MIN_FOOD_SPENT } from '../../food/MIN_FOOD_SPENT';
import type { FoodSums } from '../../food/FoodSums';
import { sumFood } from '../../food/sumFood';
import { sumFoodSums } from '../../food/sumFoodSums';
import { formatAmount } from '../../format/formatAmount';
import { budgetCardOperations } from '../../summary/budgetCardOperations';
import type { Facts } from '../Facts';
import type { Match } from '../Match';
import { percentOf } from '../percentOf';
import type { Situation } from '../Situation';

const RULES = { points: 10, usualPoints: 5 };

type Part = (sums: FoodSums) => number;

const delivery: Part = (sums) => sums.delivery;
const restaurants: Part = (sums) => sums.restaurants;
const eatingOut: Part = (sums) => sums.delivery + sums.restaurants;

function foodOf({ ledger, categories, month, usualMonths }: Facts) {
  const operations = budgetCardOperations(ledger);
  const now = foodMonth({ operations, categories, month });
  const before = sumFoodSums(usualMonths.map((m) => sumFood(operations, categories, m)));
  return { now, before };
}

function sharesOf(facts: Facts, part: Part) {
  const { now, before } = foodOf(facts);
  if (Math.min(now.total, foodTotal(before)) < MIN_FOOD_SPENT) return null;
  const share = percentOf(part(now), now.total);
  const usual = percentOf(part(before), foodTotal(before));
  const values = { процент: String(share), обычно: String(usual), всего: formatAmount(now.total) };
  const sums = { сумма: formatAmount(part(now)), продукты: formatAmount(now.groceries) };
  return { change: share - usual, values: { ...values, ...sums } };
}

function shifted(facts: Facts, part: Part, direction: number): Match | null {
  const shares = sharesOf(facts, part);
  if (shares === null || shares.change * direction < RULES.points) return null;
  return { values: shares.values };
}

function usualFood(facts: Facts): Match | null {
  const shares = sharesOf(facts, eatingOut);
  if (shares === null || Math.abs(shares.change) > RULES.usualPoints) return null;
  return { values: shares.values };
}

export const foodSituations: readonly Situation[] = [
  { id: 'delivery', weight: 52, find: (f) => shifted(f, delivery, 1) },
  { id: 'restaurants', weight: 51, find: (f) => shifted(f, restaurants, 1) },
  { id: 'eating-out', weight: 50, find: (f) => shifted(f, eatingOut, 1) },
  { id: 'home-food', weight: 37, find: (f) => shifted(f, eatingOut, -1) },
  { id: 'food-usual', weight: 25, find: usualFood },
];
