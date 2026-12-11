import { bindScreen } from '../../../app/bindScreen';
import { Donut } from '../../../charts/Donut';
import type { CategoryAmount } from '../../../domain/summary/CategoryAmount';
import type { CardVariant } from '../../../ui/GlassCard/CardVariant';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { categoryDonutParts } from '../../../ui/categoryDonutParts';
import { ShareLines } from '../../../ui/ShareLines/ShareLines';
import { CardCellsFoot } from './CardCellsFoot';
import { CategoriesTotal } from './CategoriesTotal';
import { CategoryChips } from './CategoryChips';
import { CategoryRows } from './CategoryRows';
import { categoriesFoot } from './categoriesFoot';
import { categoriesHue } from './categoriesHue';
import { monthCategoryExpenses } from './monthCategoryExpenses';
import type { SummaryInput } from './SummaryInput';
import { topShareLines } from './topShareLines';

const WIDE_LINES = 3;
const LARGE_ROWS = 5;
const SMALL_CHIPS = 3;

type Sizes = Pick<GlassCardProps, 'children' | 'small' | 'large'>;

const LARGE_LOOK = { side: true, bare: true, lift: true } as const;

function largeSize(rows: readonly CategoryAmount[], input: SummaryInput): CardVariant {
  const { categories } = input;
  const table = <CategoryRows {...{ rows, categories }} count={LARGE_ROWS} />;
  const foot = <CardCellsFoot cells={table} verdict={categoriesFoot(input)} />;
  return { children: <CategoriesTotal rows={rows} />, foot, ...LARGE_LOOK };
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
