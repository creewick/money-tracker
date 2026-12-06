import type { RuleKind } from '../domain/rule/RuleKind';

type Colors = { solid: string; pale: string };

export const RULE_COLORS: Readonly<Record<RuleKind, Colors>> = {
  need: { solid: 'var(--r-need)', pale: 'var(--rp-need)' },
  want: { solid: 'var(--r-want)', pale: 'var(--rp-want)' },
  save: { solid: 'var(--r-save)', pale: 'var(--rp-save)' },
};
