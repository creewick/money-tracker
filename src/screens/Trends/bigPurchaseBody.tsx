import { merchantNameIn } from '../../domain/merchants/merchantNameIn';
import type { BigPurchase } from '../../domain/trends/BigPurchase';
import { BigPurchaseText } from './BigPurchaseText';
import type { TrendsCardContext } from './TrendsCardContext';

export function bigPurchaseBody(big: BigPurchase, ctx: TrendsCardContext): React.JSX.Element {
  const name = merchantNameIn(ctx.merchants, big.purchase.record);
  return <BigPurchaseText big={big} name={name} />;
}
