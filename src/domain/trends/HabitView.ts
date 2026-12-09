import type { Amounts } from './Amounts';

export type HabitView = {
  month: string;
  cutDay: number;
  whole: readonly Amounts[];
  cut: readonly Amounts[];
  now: Amounts;
};
