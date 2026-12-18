import { Donut } from '../../charts/Donut';
import { sumYearCategories } from '../../domain/year/sumYearCategories';
import { categoryDonutParts } from '../../ui/categoryDonutParts';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { ShareLines } from '../../ui/ShareLines/ShareLines';
import { categoriesHue } from '../Summary/cards/categoriesHue';
import { topShareLines } from '../Summary/cards/topShareLines';
import type { YearData } from './YearData';

export function yearCategoriesCard(data: YearData, onOpen: () => void): GlassCardProps {
  const { categories } = data;
  const rows = sumYearCategories({ ...data, flow: 'expense' });
  const look = { id: 'categories', title: 'Категории', ...categoriesHue(rows, categories) };
  const children = <ShareLines lines={topShareLines(rows, categories)} />;
  const art = <Donut parts={categoryDonutParts(rows, categories)} />;
  return { ...look, children, art, onOpen };
}
