import { ChartArtBalance } from './ChartArtBalance';
import { ChartArtCategories } from './ChartArtCategories';
import { ChartArtDebts } from './ChartArtDebts';
import { ChartArtExpense } from './ChartArtExpense';
import { ChartArtFood } from './ChartArtFood';
import { ChartArtIncome } from './ChartArtIncome';
import { ChartArtIncomeExpense } from './ChartArtIncomeExpense';
import { ChartArtNet } from './ChartArtNet';
import { ChartArtOperations } from './ChartArtOperations';
import { ChartArtPayday } from './ChartArtPayday';
import { ChartArtPlanned } from './ChartArtPlanned';
import { ChartArtRule } from './ChartArtRule';
import { ChartArtSavings } from './ChartArtSavings';
import type { ChartArt } from './CHART_PAGES';
import styles from './ChartArt.module.css';

const ARTS = {
  balance: ChartArtBalance,
  operations: ChartArtOperations,
  planned: ChartArtPlanned,
  categories: ChartArtCategories,
  incomeExpense: ChartArtIncomeExpense,
  income: ChartArtIncome,
  expense: ChartArtExpense,
  net: ChartArtNet,
  rule: ChartArtRule,
  savings: ChartArtSavings,
  food: ChartArtFood,
  payday: ChartArtPayday,
  debts: ChartArtDebts,
} as const;

/** Маленькая картинка графика 34×34, как у иконок плиток. */
export function ChartArtIcon({ art }: { art: ChartArt }): React.JSX.Element {
  const Art = ARTS[art];
  return (
    <svg className={styles.icon} viewBox="0 0 34 34" aria-hidden="true">
      {<Art />}
    </svg>
  );
}
