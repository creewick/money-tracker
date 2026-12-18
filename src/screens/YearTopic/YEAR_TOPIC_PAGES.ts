import type { YearTopic } from '../../domain/year/YearTopic';
import type { YearData } from '../Year/YearData';
import { YearCategoriesPage } from './YearCategoriesPage';
import { YearExpensesPage } from './YearExpensesPage';
import { YearFoodPage } from './YearFoodPage';
import { YearIncomePage } from './YearIncomePage';
import { YearMerchantsPage } from './YearMerchantsPage';
import { YearTotalsPage } from './YearTotalsPage';
import { YearWeekdaysPage } from './YearWeekdaysPage';

type PageComponent = (props: { data: YearData }) => React.JSX.Element;

export const YEAR_TOPIC_PAGES: Readonly<Record<YearTopic, PageComponent>> = {
  totals: YearTotalsPage,
  expenses: YearExpensesPage,
  income: YearIncomePage,
  categories: YearCategoriesPage,
  merchants: YearMerchantsPage,
  weekdays: YearWeekdaysPage,
  food: YearFoodPage,
};
