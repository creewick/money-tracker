import { risingWord } from './risingWord';
import { useLineNumbers } from './useLineNumbers';
import styles from './SummaryOverview.module.css';

export function RisingText({ text }: { text: string }): React.JSX.Element {
  const ref = useLineNumbers(text);
  return (
    <p ref={ref} className={styles.text}>
      {text.split(' ').map(risingWord)}
    </p>
  );
}
