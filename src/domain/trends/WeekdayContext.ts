export type WeekdayContext = {
  daily: ReadonlyMap<string, number>;
  first: string;
  skipped: ReadonlySet<string>;
};
