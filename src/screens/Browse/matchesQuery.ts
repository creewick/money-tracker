/** Есть ли набранный текст в названии (без учёта регистра); пустой запрос подходит всему. */
export function matchesQuery(title: string, query: string): boolean {
  return title.toLowerCase().includes(query.trim().toLowerCase());
}
