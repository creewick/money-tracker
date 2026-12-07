import { assignOperationKeys } from '../statement/assignOperationKeys';
import type { StatementOperation } from '../statement/StatementOperation';
import { DEMO_PLANNED_ROWS } from './DEMO_PLANNED_ROWS';
import { DEMO_SAVING_ROW } from './DEMO_SAVING_ROW';
import { demoEverydayRows } from './demoEverydayRows';
import type { DemoRow } from './DemoRow';

export function demoOperations(month: string, index: number): StatementOperation[] {
  const rows = [...DEMO_PLANNED_ROWS, DEMO_SAVING_ROW, ...demoEverydayRows(index)];
  const operations = rows.map(({ day, amount, merchant, type = 'buy' }: DemoRow) => {
    const date = `${month}-${String(day).padStart(2, '0')}`;
    return { date, amount, type, merchant, note: '' };
  });
  return assignOperationKeys(operations.sort((a, b) => a.date.localeCompare(b.date)));
}
