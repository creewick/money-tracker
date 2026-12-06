import { RULE_NORMS } from '../../../domain/rule/RULE_NORMS';
import type { RuleKind } from '../../../domain/rule/RuleKind';
import type { RuleShares } from '../../../domain/rule/RuleShares';
import { CARD_HUES } from './CARD_HUES';

const KINDS: readonly RuleKind[] = ['need', 'want', 'save'];
const HUES = { need: CARD_HUES.ruleNeed, want: CARD_HUES.ruleWant, save: CARD_HUES.ruleSave };

export function ruleHue(percents: RuleShares): number {
  const excess = (kind: RuleKind): number => percents[kind] - RULE_NORMS[kind];
  const [top] = KINDS.filter((kind) => excess(kind) > 0).sort((a, b) => excess(b) - excess(a));
  return top === undefined ? CARD_HUES.rule : HUES[top];
}
