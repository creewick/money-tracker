export function parseLongDate(dayMonthYear: string): string {
  const [day = '', month = '', year = ''] = dayMonthYear.split('.');
  return `${year}-${month}-${day}`;
}
