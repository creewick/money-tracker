import type { Amounts } from './Amounts';

export type HabitView = {
  month: string;
  whole: readonly Amounts[];
  cut: readonly Amounts[];
  now: Amounts;
};
