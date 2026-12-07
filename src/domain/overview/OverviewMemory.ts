export type OverviewMemory = {
  date: string;
  stamp: string;
  id: string;
  variant: number;
  shown: readonly (readonly [date: string, id: string])[];
  variants: Readonly<Record<string, number>>;
};
