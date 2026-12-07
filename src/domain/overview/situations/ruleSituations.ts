import { deviations } from '../../rule/deviations';
import { RULE_NAMES } from '../../rule/RULE_NAMES';
import { RULE_NORMS } from '../../rule/RULE_NORMS';
import { RULE_TOLERANCE } from '../../rule/RULE_TOLERANCE';
import { ruleMonth } from '../../rule/ruleMonth';
import { budgetCardOperations } from '../../summary/budgetCardOperations';
import type { Facts } from '../Facts';
import type { Match } from '../Match';
import type { Situation } from '../Situation';

const RULES = { okFromDay: 20, offFromDay: 15 };

function ruleOf({ ledger, categories, month }: Facts) {
  return ruleMonth({ operations: budgetCardOperations(ledger), categories, month });
}

function worstOf(facts: Facts) {
  const { percents, base } = ruleOf(facts);
  const worst = deviations(percents).sort((a, b) => b.distance - a.distance)[0];
  return { percents, base, worst };
}

function ruleOk(facts: Facts): Match | null {
  const { percents, base, worst } = worstOf(facts);
  if (facts.day < RULES.okFromDay || base <= 0 || worst === undefined) return null;
  if (worst.distance > RULE_TOLERANCE) return null;
  const values = { нужды: String(percents.need), желания: String(percents.want) };
  return { values: { ...values, накопления: String(percents.save) } };
}

function ruleOff(facts: Facts): Match | null {
  const { percents, base, worst } = worstOf(facts);
  if (facts.day < RULES.offFromDay || base <= 0 || worst === undefined) return null;
  if (worst.distance <= RULE_TOLERANCE) return null;
  const values = { часть: RULE_NAMES[worst.kind], процент: String(percents[worst.kind]) };
  return { values: { ...values, норма: String(RULE_NORMS[worst.kind]) } };
}

export const ruleSituations: readonly Situation[] = [
  { id: 'rule-ok', weight: 42, needsFresh: true, find: ruleOk },
  { id: 'rule-off', weight: 44, needsFresh: true, find: ruleOff },
];
