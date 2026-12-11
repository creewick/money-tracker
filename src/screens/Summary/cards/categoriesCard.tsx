import { bindScreen } from '../../../app/bindScreen';
import { Donut } from '../../../charts/Donut';
import type { CategoryAmount } from '../../../domain/summary/CategoryAmount';
import type { CardVariant } from '../../../ui/GlassCard/CardVariant';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { categoryDonutParts } from '../../../ui/categoryDonutParts';
import { ShareLines } from '../../../ui/ShareLines/ShareLines';
import { CardCellsFoot } from './CardCellsFoot';
import { CategoryChips } from './CategoryChips';
import { CategoryRows } from './CategoryRows';
import { CategoryTop } from './CategoryTop';
import { categoriesFoot } from './categoriesFoot';
import { categoriesHue } from './categoriesHue';
import { monthCategoryExpenses } from './monthCategoryExpenses';
import type { SummaryInput } from './SummaryInput';
import { topShareLines } from './topShareLines';

const WIDE_LINES = 3;
const LARGE_ROWS = 4;
const SMALL_CHIPS = 3;

type Sizes = Pick<GlassCardProps, 'children' | 'small' | 'large'>;

function largeSize(rows: readonly CategoryAmount[], input: SummaryInput): CardVariant {
  const { categories } = input;
  const table = <CategoryRows {...{ rows, categories }} from={1} count={LARGE_ROWS} />;
  const top = <CategoryTop {...{ rows, categories }} />;
  const foot = <CardCellsFoot cells={table} verdict={categoriesFoot(input)} />;
  return { children: top, foot, side: true };
}

function lineSizes(rows: readonly CategoryAmount[], input: SummaryInput): Sizes {
  const { categories } = input;
  const lines = <ShareLines lines={topShareLines({ rows, categories, limit: WIDE_LINES })} />;
  const chips = <CategoryChips {...{ rows, categories }} count={SMALL_CHIPS} />;
  return { children: lines, small: { children: chips }, large: largeSize(rows, input) };
}

export function categoriesCard(input: SummaryInput): GlassCardProps {
  const rows = monthCategoryExpenses(input);
  const look = { title: 'Категории', ...categoriesHue(rows, input.categories) };
  const art = <Donut parts={categoryDonutParts(rows, input.categories)} />;
  const onOpen = bindScreen(input.open, { name: 'categories' });
  const sizes = lineSizes(rows, input);
  return { ...look, ...sizes, art, foot: categoriesFoot(input), onOpen };
}
