import { formatAmount } from '../../domain/format/formatAmount';
import type { BigPurchase } from '../../domain/trends/BigPurchase';
import { CardValue } from '../../ui/GlassCard/CardValue';
import { bigPurchaseSentence } from './bigPurchaseSentence';
import { TENGE_UNIT } from './TREND_TEXTS';
import styles from './BigPurchaseText.module.css';

type Props = { big: BigPurchase; name: string };

export function BigPurchaseText({ big, name }: Props): React.JSX.Element {
  return (
    <>
      <p className={styles.sentence}>{bigPurchaseSentence(big, name)}</p>
      <div className={styles.amount}>
        <CardValue unit={TENGE_UNIT}>{formatAmount(big.purchase.amount)}</CardValue>
      </div>
    </>
  );
}
