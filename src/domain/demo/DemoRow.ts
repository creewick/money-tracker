import type { OperationType } from '../statement/OperationType';

export type DemoRow = { day: number; amount: number; merchant: string; type?: OperationType };
