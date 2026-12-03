import { bindScreen } from '../../../app/bindScreen';
import { Donut } from '../../../charts/Donut';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { categoryDonutParts } from '../../../ui/categoryDonutParts';
import { ShareLines } from '../../../ui/ShareLines/ShareLines';
import { categoriesFoot } from './categoriesFoot';
import { categoriesHue } from './categoriesHue';
import { monthCategoryExpenses } from './monthCategoryExpenses';
import type { SummaryInput } from './SummaryInput';
import { topShareLines } from './topShareLines';

export function categoriesCard(input: SummaryInput): GlassCardProps {
  const rows = monthCategoryExpenses(input);
  const look = { title: 'Категории', ...categoriesHue(rows, input.categories) };
  const children = <ShareLines lines={topShareLines(rows, input.categories)} />;
  const art = <Donut parts={categoryDonutParts(rows, input.categories)} />;
  const onOpen = bindScreen(input.open, { name: 'categories' });
  return { ...look, children, art, foot: categoriesFoot(rows, input.today), onOpen };
}
