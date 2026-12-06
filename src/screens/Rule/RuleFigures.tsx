import styles from './Rule.module.css';

type Props = { share: string; amount: string };

export function RuleFigures({ share, amount }: Props): React.JSX.Element {
  return (
    <>
      <span className={styles.share}>{share}</span>
      <span className={styles.amount}>{amount}</span>
    </>
  );
}
