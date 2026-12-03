export type AmountTone = 'internal' | 'income' | 'expense';

export function amountTone(amount: number, internal: boolean): AmountTone {
  if (internal) return 'internal';
  return amount > 0 ? 'income' : 'expense';
}
