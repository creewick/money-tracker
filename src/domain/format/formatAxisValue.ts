const THOUSAND = 1000;
const MILLION = 1_000_000;
const AXIS = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 });

export function formatAxisValue(value: number): string {
  if (value === 0) return '0';
  if (Math.abs(value) >= MILLION) return `${AXIS.format(value / MILLION)}м`;
  return `${AXIS.format(value / THOUSAND)}к`;
}
