import type { CSSProperties } from 'react';
import type { RuleKind } from '../../domain/rule/RuleKind';
import { RULE_COLORS } from '../../ui/RULE_COLORS';

const PERCENT = 100;

export function barStyle(kind: RuleKind, fill: number): CSSProperties {
  return { width: `${String(fill * PERCENT)}%`, background: RULE_COLORS[kind].solid };
}
