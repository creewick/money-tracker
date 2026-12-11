const cardMonthPrefix = (accountId: string): string => `card_${accountId}_`;

export const STORAGE_KEYS = {
  accounts: 'accounts',
  categories: 'categories',
  merchants: 'merchants',
  overrides: 'overrides',
  plans: 'plans',
  summaryLayout: 'summary_layout',
  overview: 'overview',
  tips: 'tips',
  food: 'food',
  appearance: 'appearance',
  vault: 'vault',
  lockout: 'lockout',
  cardMonthPrefix,
  cardMonth: (accountId: string, month: string): string =>
    `${cardMonthPrefix(accountId)}${month.replace('-', '_')}`,
  depositHistory: (accountId: string): string => `deposit_${accountId}`,
} as const;
