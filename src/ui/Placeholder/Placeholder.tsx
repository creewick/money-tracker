import styles from './Placeholder.module.css';

type PlaceholderProps = { text: string };

export function Placeholder({ text }: PlaceholderProps): React.JSX.Element {
  return <p className={styles.text}>{text}</p>;
}
