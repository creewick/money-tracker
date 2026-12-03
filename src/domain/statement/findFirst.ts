export function findFirst(pattern: RegExp, text: string): string | null {
  return pattern.exec(text)?.[1] ?? null;
}
