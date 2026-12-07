import styles from './Tooltip.module.css';

export function TooltipWords({ title, text }: { title: string; text: string }): React.JSX.Element {
  return (
    <div className={styles.words}>
      <p className={styles.title}>{title}</p>
      <p className={styles.text}>{text}</p>
    </div>
  );
}
