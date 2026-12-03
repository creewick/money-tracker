const STEPS = { one: 1, two: 2, twoAndHalf: 2.5, five: 5, ten: 10 } as const;

export const NICE_STEPS: readonly number[] = Object.values(STEPS);
