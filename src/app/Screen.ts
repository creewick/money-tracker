export type Screen =
  | { name: 'account'; accountId: string }
  | { name: 'category'; categoryId: string }
  | { name: 'categories' }
  | { name: 'merchants' };
