const percents = '92 108 97 104 100 95';

export const DEMO_EVERYDAY_FACTORS: readonly number[] = percents
  .split(' ')
  .map((percent) => Number(`${percent}e-2`));
