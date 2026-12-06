import type { RuleBreakdown } from '../../domain/rule/RuleBreakdown';
import { ruleMonth } from '../../domain/rule/ruleMonth';
import type { CategoriesData } from '../Categories/CategoriesData';

export function ruleOfMonth(
  { operations, categories }: CategoriesData,
  month: string,
): RuleBreakdown {
  return ruleMonth({ operations, categories, month });
}
