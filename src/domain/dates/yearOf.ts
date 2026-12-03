const YEAR_LENGTH = 4;

export function yearOf(isoDate: string): string {
  return isoDate.slice(0, YEAR_LENGTH);
}
