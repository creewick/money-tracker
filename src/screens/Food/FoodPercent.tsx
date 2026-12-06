import styles from '../IncomeExpense/IncomeExpense.module.css';

const PERCENT = 100;

export function FoodPercent({ share }: { share: number | null }): React.JSX.Element | null {
  if (share === null) return null;
  const text = `${String(Math.round(share * PERCENT))}%`;
  return <div className={styles.center}>{<span className={styles.percent}>{text}</span>}</div>;
}
