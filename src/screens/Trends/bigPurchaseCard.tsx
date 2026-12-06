import { bindScreen } from '../../app/bindScreen';
import { Donut } from '../../charts/Donut';
import type { BigPurchase } from '../../domain/trends/BigPurchase';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { bigPurchaseParts } from './bigPurchaseParts';
import { bigPurchaseScreen } from './bigPurchaseScreen';
import { BigPurchaseText } from './BigPurchaseText';
import { cardLook } from './cardLook';
import { findTrendLook } from './findTrendLook';
import { BIG_PURCHASE_TITLE } from './TREND_TEXTS';
import type { TrendsCardContext } from './TrendsCardContext';

export function bigPurchaseCard(big: BigPurchase, ctx: TrendsCardContext): GlassCardProps {
  const look = findTrendLook(big.purchase.categoryId, ctx.categories);
  const art = <Donut parts={bigPurchaseParts(big, look.color)} />;
  const onOpen = bindScreen(ctx.open, bigPurchaseScreen(big.purchase));
  const head = { id: 'big', title: BIG_PURCHASE_TITLE };
  return { ...head, ...cardLook(look), children: <BigPurchaseText big={big} />, art, onOpen };
}
