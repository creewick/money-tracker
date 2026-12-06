import type { RuleKind } from './RuleKind';

export const RULE_NORMS: Readonly<Record<RuleKind, number>> = { need: 50, want: 30, save: 20 };
