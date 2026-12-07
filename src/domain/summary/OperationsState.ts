export type OperationsState =
  | { kind: 'empty' }
  | { kind: 'stale'; lastStatement: string }
  | { kind: 'sorted' }
  | { kind: 'unsorted'; count: number };
