import type { RuleKind } from './RuleKind';

export const RULE_NAMES: Readonly<Record<RuleKind, string>> = {
  need: 'Нужды',
  want: 'Желания',
  save: 'Сбережения',
};
