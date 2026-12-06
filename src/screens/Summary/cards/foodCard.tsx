import { bindScreen } from '../../../app/bindScreen';
import { FoodGauge } from '../../../charts/FoodGauge';
import { dateParts } from '../../../domain/dates/dateParts';
import { foodCardLine } from '../../../domain/food/foodCardLine';
import { foodGaugeOf } from '../../../domain/food/foodGaugeOf';
import { ColumnRows } from '../../../ui/Columns/ColumnRows';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { CARD_HUES } from './CARD_HUES';
import { foodColumns } from '../../Food/foodColumns';
import { foodOf } from './foodOf';
import type { SummaryInput } from './SummaryInput';

const LOOK = { title: 'Питание', hue: CARD_HUES.food } as const;

export function foodCard(input: SummaryInput): GlassCardProps {
  const food = foodOf(input);
  return {
    ...LOOK,
    children: <ColumnRows items={foodColumns(food, input.categories)} />,
    art: <FoodGauge gauge={foodGaugeOf(food)} />,
    foot: foodCardLine(food, dateParts(input.today).day),
    onOpen: bindScreen(input.open, { name: 'food' }),
  };
}
