export type PeriodSearchChip = {
  kind: 'period';
  id: string;
  label: string;
  from: string;
  to: string;
  records?: readonly string[];
};
