import styles from './TitleBar.module.css';

type TitleBarProps = { title: string };

/** Заголовок экрана на одной линии с системными кнопками Telegram */
export function TitleBar({ title }: TitleBarProps): React.JSX.Element {
  return (
    <header className={styles.bar}>
      <h1 className={styles.title}>{title}</h1>
    </header>
  );
}
