import styles from './Categories.module.css';

export function TableHeader({ title }: { title: string }): React.JSX.Element {
  return (
    <div className={styles.head}>
      <h2 className={styles.headTitle}>{title}</h2>
      <span className={styles.headCell}>Доля</span>
      <span className={styles.headCell}>Сумма</span>
    </div>
  );
}
