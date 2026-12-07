import { bindScreen } from '../../../app/bindScreen';
import { FoodGauge } from '../../../charts/FoodGauge';
import type { Category } from '../../../domain/categories/Category';
import { dateParts } from '../../../domain/dates/dateParts';
import { foodCardLine } from '../../../domain/food/foodCardLine';
import { foodGaugeOf } from '../../../domain/food/foodGaugeOf';
import { ColumnRows } from '../../../ui/Columns/ColumnRows';
import type { FoodFigures } from '../../../domain/food/FoodFigures';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { foodColorsOf } from '../../../ui/foodColorsOf';
import { foodColumns } from '../../Food/foodColumns';
import { foodGlow } from './foodGlow';
import { foodOf } from './foodOf';
import type { SummaryInput } from './SummaryInput';

const LOOK = { title: 'Питание', artShape: 'spaced' } as const;

export function foodCard(input: SummaryInput): GlassCardProps {
  const food = foodOf(input);
  return {
    ...LOOK,
    ...gaugeParts(food, input.categories),
    children: <ColumnRows items={foodColumns(food, input.categories)} />,
    foot: foodCardLine(food, dateParts(input.today).day),
    onOpen: bindScreen(input.open, { name: 'food' }),
  };
}

type Look = Pick<GlassCardProps, 'art' | 'hue' | 'chroma' | 'warm'>;

function gaugeParts(food: FoodFigures, categories: readonly Category[]): Look {
  const gauge = foodGaugeOf(food);
  const art = <FoodGauge gauge={gauge} colors={foodColorsOf(categories)} />;
  return { ...foodGlow(gauge.share, categories), art };
}
