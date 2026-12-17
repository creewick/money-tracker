import styles from './AppLoading.module.css';

export function AppLoadError(): React.JSX.Element {
  return <p className={styles.note}>Не удалось загрузить приложение. Откройте его заново.</p>;
}
