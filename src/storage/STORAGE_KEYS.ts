const cardMonthPrefix = (accountId: string): string => `card_${accountId}_`;

export const STORAGE_KEYS = {
  accounts: 'accounts',
  categories: 'categories',
  cardMonthPrefix,
  cardMonth: (accountId: string, month: string): string =>
    `${cardMonthPrefix(accountId)}${month.replace('-', '_')}`,
  depositHistory: (accountId: string): string => `deposit_${accountId}`,
} as const;
