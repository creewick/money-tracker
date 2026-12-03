const SHARE_PHRASES = [
  { from: 0.55, words: 'больше половины трат' },
  { from: 0.45, words: 'около половины трат' },
  { from: 0.38, words: 'больше трети трат' },
  { from: 0.3, words: 'около трети трат' },
  { from: 0.23, words: 'четверть трат' },
] as const;

export function shareWords(share: number): string | null {
  return SHARE_PHRASES.find(({ from }) => share >= from)?.words ?? null;
}
