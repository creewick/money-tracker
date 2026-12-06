import { bindScreen } from '../../../app/bindScreen';
import { FoodGauge } from '../../../charts/FoodGauge';
import { foodGaugeOf } from '../../../domain/food/foodGaugeOf';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { CARD_HUES } from './CARD_HUES';
import { foodOf } from './foodOf';
import { FoodFoot } from './FoodFoot';
import { FoodValue } from './FoodValue';
import type { SummaryInput } from './SummaryInput';

const LOOK = { title: 'Питание', hue: CARD_HUES.food } as const;

export function foodCard(input: SummaryInput): GlassCardProps {
  const food = foodOf(input);
  return {
    ...LOOK,
    children: <FoodValue food={food} today={input.today} />,
    art: <FoodGauge gauge={foodGaugeOf(food)} />,
    foot: <FoodFoot food={food} categories={input.categories} />,
    onOpen: bindScreen(input.open, { name: 'food' }),
  };
}
