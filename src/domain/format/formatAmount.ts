const WHOLE = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 });

export function formatAmount(value: number): string {
  return WHOLE.format(Math.round(value));
}
