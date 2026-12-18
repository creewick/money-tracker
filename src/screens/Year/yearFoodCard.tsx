import { FoodGauge } from '../../charts/FoodGauge';
import { foodGaugeOf } from '../../domain/food/foodGaugeOf';
import { foodYear } from '../../domain/year/foodYear';
import { foodYearLine } from '../../domain/year/foodYearLine';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { foodColorsOf } from '../../ui/foodColorsOf';
import { foodColumns } from '../Food/foodColumns';
import { FoodCardBody } from '../Summary/cards/FoodCardBody';
import { foodGlow } from '../Summary/cards/foodGlow';
import { activeMonths } from './activeMonths';
import type { YearData } from './YearData';
import { yearFiguresOf } from './yearFiguresOf';

const LOOK = { id: 'food', title: 'Питание', artShape: 'spaced' } as const;

export function yearFoodCard(data: YearData, onOpen: () => void): GlassCardProps {
  const { operations, categories, foodSettings: settings } = data;
  const food = foodYear({ operations, categories, settings }, data.year);
  const gauge = foodGaugeOf(food);
  const art = <FoodGauge gauge={gauge} colors={foodColorsOf()} />;
  const children = <FoodCardBody total={food.total} items={foodColumns(food)} />;
  const foot = foodYearLine(food, activeMonths(yearFiguresOf(data).months));
  return { ...LOOK, ...foodGlow(gauge.share), art, children, foot, onOpen };
}
