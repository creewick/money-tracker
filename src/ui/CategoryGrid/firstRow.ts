export function firstRow(ids: readonly string[], selected: string, columns: number): string[] {
  if (ids.length <= columns) return [...ids];
  const row = ids.slice(0, Math.max(columns - 1, 0));
  if (row.includes(selected) || !ids.includes(selected)) return row;
  return [...row.slice(0, -1), selected];
}
