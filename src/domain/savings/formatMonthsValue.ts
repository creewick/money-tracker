const TENTHS = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 });

export function formatMonthsValue(months: number): string {
  return TENTHS.format(months);
}
