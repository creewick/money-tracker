export type BalanceTimeline = {
  first: string;
  last: string;
  end: string;
  history: ReadonlyMap<string, number>;
  forecast: ReadonlyMap<string, number>;
};
