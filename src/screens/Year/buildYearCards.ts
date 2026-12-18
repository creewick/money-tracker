import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import type { YearData } from './YearData';
import { yearCategoriesCard } from './yearCategoriesCard';
import { yearExpensesCard } from './yearExpensesCard';
import { yearFiguresOf } from './yearFiguresOf';
import { yearFoodCard } from './yearFoodCard';
import { yearHeadlineCard } from './yearHeadlineCard';
import { yearIncomeCard } from './yearIncomeCard';
import { yearMerchantsCard } from './yearMerchantsCard';
import { yearOpener } from './yearOpener';
import { yearWeekdaysCard } from './yearWeekdaysCard';

export function buildYearCards(data: YearData): GlassCardProps[] {
  const figures = yearFiguresOf(data);
  return [
    yearHeadlineCard(figures, yearOpener(data, 'totals')),
    yearExpensesCard(figures, yearOpener(data, 'expenses')),
    yearIncomeCard(figures, yearOpener(data, 'income')),
    ...detailCards(data),
  ];
}

function detailCards(data: YearData): GlassCardProps[] {
  return [
    yearCategoriesCard(data, yearOpener(data, 'categories')),
    yearMerchantsCard(data, yearOpener(data, 'merchants')),
    yearWeekdaysCard(data, yearOpener(data, 'weekdays')),
    yearFoodCard(data, yearOpener(data, 'food')),
  ];
}
