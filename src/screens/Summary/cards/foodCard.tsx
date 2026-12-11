import { bindScreen } from '../../../app/bindScreen';
import { FoodGauge } from '../../../charts/FoodGauge';
import { dateParts } from '../../../domain/dates/dateParts';
import { foodCardLine } from '../../../domain/food/foodCardLine';
import { foodGaugeOf } from '../../../domain/food/foodGaugeOf';
import { FoodLargeFoot } from './FoodLargeFoot';
import { FoodCardTotal } from './FoodCardTotal';
import { FoodCardBody } from './FoodCardBody';
import type { Category } from '../../../domain/categories/Category';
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
  const line = foodCardLine(food, dateParts(input.today).day);
  const body = bodyParts({ food, line, categories: input.categories });
  const onOpen = bindScreen(input.open, { name: 'food' });
  return { ...LOOK, ...gaugeParts(food), ...body, foot: line, onOpen };
}

type Body = Pick<GlassCardProps, 'children' | 'small' | 'large'>;

type BodySource = { food: FoodFigures; line: string; categories: readonly Category[] };

function bodyParts({ food, line, categories }: BodySource): Body {
  const children = <FoodCardBody total={food.total} items={foodColumns(food)} />;
  const total = <FoodCardTotal total={food.total} />;
  const foot = <FoodLargeFoot {...{ food, line, categories }} />;
  return { children, small: { children: total }, large: { children: total, foot, side: true } };
}

type Look = Pick<GlassCardProps, 'art' | 'hue' | 'chroma' | 'warm'>;

function gaugeParts(food: FoodFigures): Look {
  const gauge = foodGaugeOf(food);
  const art = <FoodGauge gauge={gauge} colors={foodColorsOf()} />;
  return { ...foodGlow(gauge.share), art };
}
