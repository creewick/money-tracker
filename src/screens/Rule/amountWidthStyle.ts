import type { CSSProperties } from 'react';
import type { RuleBreakdown } from '../../domain/rule/RuleBreakdown';
import { amountColumnWidth } from '../../ui/amountColumnWidth';
import { ruleAmounts } from './ruleAmounts';

export function amountWidthStyle(rule: RuleBreakdown): CSSProperties {
  return { '--aw': `${String(amountColumnWidth(ruleAmounts(rule)))}px` };
}
