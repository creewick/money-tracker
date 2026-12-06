import { monthOf } from '../../../domain/dates/monthOf';
import type { RuleBreakdown } from '../../../domain/rule/RuleBreakdown';
import { ruleMonth } from '../../../domain/rule/ruleMonth';
import { budgetCardOperations } from '../../../domain/summary/budgetCardOperations';
import type { SummaryInput } from './SummaryInput';

export function ruleOf({ ledger, categories, today }: SummaryInput): RuleBreakdown {
  const operations = budgetCardOperations(ledger);
  return ruleMonth({ operations, categories, month: monthOf(today) });
}
