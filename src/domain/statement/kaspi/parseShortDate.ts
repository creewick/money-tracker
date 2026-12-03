export function parseShortDate(dayMonthYear: string): string {
  const [day = '', month = '', year = ''] = dayMonthYear.split('.');
  return `20${year}-${month}-${day}`;
}
