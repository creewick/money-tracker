export type RecurringOccurrence = {
  day: number;
  amount: number;
  varies: boolean;
  paid: ReadonlySet<string>;
};
