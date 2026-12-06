import type { RuleKind } from './RuleKind';

export type Deviation = { kind: RuleKind; title: string; distance: number; more: boolean };
