import type { MonthBar } from '../domain/monthly/MonthBar';

type Look = { fill: string; rounded: boolean; dim: boolean };
type Source = { color: string; hatch: string; dim: boolean };

export function partLooks(
  bar: MonthBar,
  { color, hatch, dim }: Source,
): { fact: Look; rest: Look } {
  return {
    fact: { fill: color, rounded: bar.rest === 0, dim },
    rest: { fill: hatch, rounded: true, dim },
  };
}
