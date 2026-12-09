import { bindScreen } from '../../app/bindScreen';
import type { BigPurchase } from '../../domain/trends/BigPurchase';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { bigPurchaseBody } from './bigPurchaseBody';
import { bigPurchaseScreen } from './bigPurchaseScreen';
import { cardLook } from './cardLook';
import { findTrendLook } from './findTrendLook';
import { BIG_PURCHASE_TITLE } from './TREND_TEXTS';
import type { TrendsCardContext } from './TrendsCardContext';

export function bigPurchaseCard(big: BigPurchase, ctx: TrendsCardContext): GlassCardProps {
  const look = findTrendLook(big.purchase.categoryId, ctx);
  const onOpen = bindScreen(ctx.open, bigPurchaseScreen(big.purchase));
  const head = { id: 'big', title: BIG_PURCHASE_TITLE, children: bigPurchaseBody(big, ctx) };
  return { ...head, ...cardLook(look), artShape: 'none', onOpen };
}
