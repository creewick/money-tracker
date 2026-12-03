const MS_PER_DAY = 86_400_000;
const ISO_DATE_LENGTH = 10;

export function addDays(isoDate: string, days: number): string {
  const time = Date.parse(`${isoDate}T00:00:00Z`) + days * MS_PER_DAY;
  return new Date(time).toISOString().slice(0, ISO_DATE_LENGTH);
}
