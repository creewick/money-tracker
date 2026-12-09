import type { BigPurchase } from '../../domain/trends/BigPurchase';
import { bigPurchaseRows } from './bigPurchaseRows';
import { bigPurchaseSentence } from './bigPurchaseSentence';
import { TrendRowList } from './TrendRowList';
import styles from './TrendFigures.module.css';

type Props = { big: BigPurchase; name: string };

export function BigPurchaseText({ big, name }: Props): React.JSX.Element {
  return (
    <>
      <p className={styles.sentence}>{bigPurchaseSentence(big, name)}</p>
      <TrendRowList rows={bigPurchaseRows(big)} />
    </>
  );
}
