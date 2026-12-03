type KeyParts = { date: string; amount: number; merchant: string; note: string };

export function operationKey({ date, amount, merchant, note }: KeyParts, index: number): string {
  return `${date}|${String(amount)}|${merchant}|${note}#${String(index)}`;
}
