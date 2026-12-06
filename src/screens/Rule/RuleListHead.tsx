import styles from './Rule.module.css';

export function RuleListHead(): React.JSX.Element {
  return (
    <div className={styles.head}>
      <span className={styles.headName}>Категории</span>
      <span className={styles.headCell}>Доля</span>
      <span className={styles.headCell}>Сумма</span>
    </div>
  );
}
