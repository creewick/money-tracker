import type { DonutPart } from '../../charts/DonutPart';
import { DONUT_SHAPE } from '../../charts/DONUT_SHAPE';
import type { BigPurchase } from '../../domain/trends/BigPurchase';

export function bigPurchaseParts({ purchase, share }: BigPurchase, color: string): DonutPart[] {
  const rest = Math.max(0, purchase.amount / share - purchase.amount);
  return [
    { value: purchase.amount, color },
    { value: rest, color: DONUT_SHAPE.restColor },
  ];
}
