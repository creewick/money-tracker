import type { Category } from '../../domain/categories/Category';
import type { RuleKind } from '../../domain/rule/RuleKind';

export type RuleRowData = {
  category: Category;
  name: string;
  share: string;
  amount: string;
  fill: number;
  kind: RuleKind;
};
