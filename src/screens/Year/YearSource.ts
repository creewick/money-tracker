import type { Screen } from '../../app/Screen';
import type { Category } from '../../domain/categories/Category';
import type { OperationRecord } from '../../domain/search/OperationRecord';
import type { FoodSettings } from '../../domain/food/FoodSettings';
import type { MerchantSummary } from '../../domain/merchants/MerchantSummary';
import type { StatementOperation } from '../../domain/statement/StatementOperation';

export type YearSource = {
  operations: readonly StatementOperation[];
  records: readonly OperationRecord[];
  categories: readonly Category[];
  merchants: readonly MerchantSummary[];
  foodSettings: FoodSettings;
  today: string;
  open: (screen: Screen) => void;
};
