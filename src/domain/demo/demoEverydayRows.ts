import { DEMO_EVERYDAY_FACTORS } from './DEMO_EVERYDAY_FACTORS';
import { DEMO_FREQUENT_SHOPS } from './DEMO_FREQUENT_SHOPS';
import { DEMO_OCCASIONAL_ROWS } from './DEMO_OCCASIONAL_ROWS';
import type { DemoRow } from './DemoRow';

export function demoEverydayRows(index: number): DemoRow[] {
  const factor = DEMO_EVERYDAY_FACTORS[index] ?? 1;
  const frequent = DEMO_FREQUENT_SHOPS.flatMap(({ merchant, amount, days }) =>
    days.split(' ').map((day) => ({ day: Number(day), amount, merchant })),
  );
  const even = index % 2 === 0;
  const occasional = DEMO_OCCASIONAL_ROWS.filter((row) => row.evenMonths === even);
  const rows: DemoRow[] = [...frequent, ...occasional];
  return rows.map((row) => ({ ...row, amount: Math.round(row.amount * factor) }));
}
