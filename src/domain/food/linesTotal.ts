import type { FoodLine } from './FoodLine';

export function linesTotal(lines: readonly FoodLine[]): number {
  return lines.reduce((sum, line) => sum + line.amount, 0);
}
