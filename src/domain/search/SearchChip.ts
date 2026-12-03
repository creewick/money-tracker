export type SearchChip =
  | { kind: 'category'; id: string; label: string }
  | { kind: 'account'; id: string; label: string }
  | { kind: 'merchant'; id: string; label: string }
  | { kind: 'period'; id: string; label: string; from: string; to: string };
