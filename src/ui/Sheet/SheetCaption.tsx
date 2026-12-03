import styles from './Sheet.module.css';

export function SheetCaption({ children }: { children: string }): React.JSX.Element {
  return <p className={styles.caption}>{children}</p>;
}
