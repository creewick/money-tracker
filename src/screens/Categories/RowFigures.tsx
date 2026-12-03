import { formatMoney } from '../../domain/format/formatMoney';
import styles from './Categories.module.css';

const PERCENT = 100;

type Props = { name: string; share: number; amount: number };

export function RowFigures({ name, share, amount }: Props): React.JSX.Element {
  return (
    <>
      <span className={styles.title}>{name}</span>
      <span className={styles.share}>{Math.round(share * PERCENT)}%</span>
      <span className={styles.amount}>{formatMoney(amount)}</span>
    </>
  );
}
