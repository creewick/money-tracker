export type DateParts = { year: number; month: number; day: number };

export function dateParts(isoDate: string): DateParts {
  const [year = 0, month = 1, day = 1] = isoDate.split('-').map(Number);
  return { year, month, day };
}
