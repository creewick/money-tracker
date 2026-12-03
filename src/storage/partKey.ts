export function partKey(key: string, index: number): string {
  return `${key}_${String(index)}`;
}
