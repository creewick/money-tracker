import { formatAmount } from '../../domain/format/formatAmount';
import { NBSP } from '../../domain/format/NBSP';
import type { BigPurchase } from '../../domain/trends/BigPurchase';
import { CardCaption } from '../../ui/GlassCard/CardCaption';
import { CardValue } from '../../ui/GlassCard/CardValue';
import { bigPurchaseCaption } from './bigPurchaseCaption';

const PERCENT = 100;

export function BigPurchaseText({ big }: { big: BigPurchase }): React.JSX.Element {
  const share = String(Math.round(big.share * PERCENT));
  return (
    <>
      <CardValue unit="₸">{formatAmount(big.purchase.amount)}</CardValue>
      <CardCaption>{bigPurchaseCaption(big)}</CardCaption>
      <CardCaption>{`${share}%${NBSP}расходов месяца`}</CardCaption>
    </>
  );
}
