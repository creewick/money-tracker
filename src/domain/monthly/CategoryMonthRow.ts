export type CategoryMonthRow = {
  categoryId: string;
  values: readonly number[];
  now: number;
  average: number | null;
};
