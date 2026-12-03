import { ProgressiveBlur } from '../ProgressiveBlur/ProgressiveBlur';
import styles from './TitleBar.module.css';

type TitleBarProps = { title: string };

export function TitleBar({ title }: TitleBarProps): React.JSX.Element {
  return (
    <header className={styles.bar}>
      <ProgressiveBlur />
      <h1 className={styles.title}>{title}</h1>
    </header>
  );
}
