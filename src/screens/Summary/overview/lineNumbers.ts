export function lineNumbers(tops: readonly number[]): number[] {
  const lines = [...new Set(tops)];
  return tops.map((top) => lines.indexOf(top));
}
