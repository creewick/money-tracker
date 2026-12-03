const MONTH_LENGTH = 7;

export function monthOf(isoDate: string): string {
  return isoDate.slice(0, MONTH_LENGTH);
}
