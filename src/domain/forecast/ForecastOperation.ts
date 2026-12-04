import type { FlowKind } from './FlowKind';

export type ForecastOperation = {
  date: string;
  amount: number;
  categoryId: string;
  merchantKey: string;
  name: string;
  kind: FlowKind;
};
