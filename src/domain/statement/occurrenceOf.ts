export function occurrenceOf(key: string): number {
  const index = Number(/#(\d+)$/.exec(key)?.[1] ?? '0');
  return Number.isInteger(index) ? index : 0;
}
