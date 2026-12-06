import { RULE_RINGS } from './RULE_RINGS';

const DIGITS = 2;

export function ringSectorPoint(radius: number, angle: number): string {
  const x = RULE_RINGS.center + radius * Math.cos(angle);
  const y = RULE_RINGS.center + radius * Math.sin(angle);
  return `${x.toFixed(DIGITS)} ${y.toFixed(DIGITS)}`;
}
