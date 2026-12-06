export type MonthTip = {
  label: string;
  total: number;
  approximate: boolean;
  split: { income: number; expenses: number } | null;
};
