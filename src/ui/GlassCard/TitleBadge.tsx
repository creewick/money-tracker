import styles from './GlassCard.module.css';

export function TitleBadge({ text }: { text: string | undefined }): React.JSX.Element | null {
  return text === undefined ? null : <span className={styles.badge}>{text}</span>;
}
