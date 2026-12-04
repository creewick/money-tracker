import styles from './Form.module.css';

export function FormCaption({ children }: { children: string }): React.JSX.Element {
  return <p className={styles.caption}>{children}</p>;
}
