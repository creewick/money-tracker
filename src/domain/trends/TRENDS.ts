export const TRENDS = {
  historyMonths: 3,
  minHistory: 2,
  minDays: 5,
  minHabitDays: 7,
  wholeMonth: 31,
  minAmount: 9000,
  minImpact: 15000,
  minChange: 0.33,
  minTotalChange: 0.15,
  steadyAmount: 15000,
  steadyBand: 0.12,
  maxMoved: 5,
  maxSteady: 3,
  maxHabits: 2,
  minPerMonth: 4,
  maxTicket: 20000,
  minRepeats: 2,
  repeatRatio: 1.5,
  minRepeatGap: 3,
  minChecks: 3,
  minCheckPurchases: 6,
  minCheckChange: 0.25,
  minCheckGap: 800,
  bigMinPurchases: 8,
  bigMinAmount: 20000,
  bigTimesMedian: 5,
  total: '*',
} as const;

export const SPENDING_SKIPPED: ReadonlySet<string> = new Set(['none', 'travel']);
export const HABIT_SKIPPED: ReadonlySet<string> = new Set([
  'none',
  'travel',
  'home',
  'transfer_out',
  'cash',
]);
export const BIG_SKIPPED: ReadonlySet<string> = new Set(['home', 'transfer_out', 'cash']);
