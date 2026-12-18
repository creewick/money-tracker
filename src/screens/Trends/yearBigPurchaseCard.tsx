import { bindScreen } from '../../app/bindScreen';
import { merchantNameIn } from '../../domain/merchants/merchantNameIn';
import { yearBigPurchase } from '../../domain/year/yearBigPurchase';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { bigPurchaseScreen } from './bigPurchaseScreen';
import { cardLook } from './cardLook';
import { findTrendLook } from './findTrendLook';
import { BIG_PURCHASE_TITLE } from './TREND_TEXTS';
import type { YearShiftSource } from './YearShiftSource';
import { YearBigPurchaseBody } from './YearBigPurchaseBody';

export function yearBigPurchaseCard({ data, ctx }: YearShiftSource): GlassCardProps[] {
  const { records, categories, year } = data;
  const big = yearBigPurchase({ records, categories, year });
  if (big === null) return [];
  const name = merchantNameIn(ctx.merchants, big.purchase.record);
  const onOpen = bindScreen(ctx.open, bigPurchaseScreen(big.purchase));
  const children = <YearBigPurchaseBody big={big} name={name} year={year} />;
  const look = cardLook(findTrendLook(big.purchase.categoryId, ctx));
  return [{ ...look, id: 'big', title: BIG_PURCHASE_TITLE, artShape: 'none', children, onOpen }];
}
