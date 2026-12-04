import styles from './Balance.module.css';

export function ForecastHeader(): React.JSX.Element {
  return (
    <div className={styles.tableHead}>
      <h2 className={styles.tableTitle}>Категории</h2>
      <span className={styles.headCell}>Факт</span>
      <span className={styles.headCell}>Прогноз</span>
    </div>
  );
}
