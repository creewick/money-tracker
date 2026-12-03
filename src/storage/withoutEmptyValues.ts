export function withoutEmptyValues(items: Record<string, string>): Record<string, string> {
  return Object.fromEntries(Object.entries(items).filter(([, value]) => value !== ''));
}
