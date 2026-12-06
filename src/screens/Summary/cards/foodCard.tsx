import { bindScreen } from '../../../app/bindScreen';
import { FoodGauge } from '../../../charts/FoodGauge';
import { dateParts } from '../../../domain/dates/dateParts';
import { foodCardLine } from '../../../domain/food/foodCardLine';
import { foodGaugeOf } from '../../../domain/food/foodGaugeOf';
import { ColumnRows } from '../../../ui/Columns/ColumnRows';
import type { FoodFigures } from '../../../domain/food/FoodFigures';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { foodColumns } from '../../Food/foodColumns';
import { foodGlow } from './foodGlow';
import { foodOf } from './foodOf';
import type { SummaryInput } from './SummaryInput';

const LOOK = { title: 'Питание', artShape: 'spaced' } as const;

export function foodCard(input: SummaryInput): GlassCardProps {
  const food = foodOf(input);
  return {
    ...LOOK,
    ...gaugeParts(food),
    children: <ColumnRows items={foodColumns(food, input.categories)} />,
    foot: foodCardLine(food, dateParts(input.today).day),
    onOpen: bindScreen(input.open, { name: 'food' }),
  };
}

function gaugeParts(food: FoodFigures): Pick<GlassCardProps, 'art' | 'hue' | 'warm'> {
  const gauge = foodGaugeOf(food);
  return { ...foodGlow(gauge.share), art: <FoodGauge gauge={gauge} /> };
}
