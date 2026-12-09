export type RepeatCadence =
  { unit: 'once' } | { unit: 'days'; every: number } | { unit: 'months'; every: number };
