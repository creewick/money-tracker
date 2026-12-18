import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import type { YearData } from '../Year/YearData';
import { categoryShiftItems } from './categoryShiftItems';
import { merchantShiftItems } from './merchantShiftItems';
import type { TrendsCardContext } from './TrendsCardContext';
import { yearBigPurchaseCard } from './yearBigPurchaseCard';
import { yearShiftCard } from './yearShiftCard';
import { yearTotalCard } from './yearTotalCard';

export function yearTrendCards(data: YearData, ctx: TrendsCardContext): GlassCardProps[] {
  const source = { data, ctx };
  const shifts = [...categoryShiftItems(source), ...merchantShiftItems(source)];
  return [
    ...yearTotalCard('expense', source),
    ...yearTotalCard('income', source),
    ...yearBigPurchaseCard(source),
    ...shifts.map((item) => yearShiftCard(item, source)),
  ];
}
