import { bindScreen } from '../../app/bindScreen';
import type { Trend } from '../../domain/trends/Trend';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { cardLook } from './cardLook';
import { findTrendLook } from './findTrendLook';
import { trendBody } from './trendBody';
import { trendHead } from './trendHead';
import { trendScreen } from './trendScreen';
import type { TrendsCardContext } from './TrendsCardContext';

export function trendCard(trend: Trend, ctx: TrendsCardContext): GlassCardProps {
  const look = findTrendLook(trend.categoryId, ctx.categories);
  const onOpen = bindScreen(ctx.open, trendScreen(trend, look.name));
  const head = trendHead(trend, look.name);
  return { ...head, ...cardLook(look), ...trendBody(trend, look.color), onOpen };
}
