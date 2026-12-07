import { Fragment } from 'react';
import styles from './SummaryOverview.module.css';

export function risingWord(word: string, index: number): React.JSX.Element {
  return (
    <Fragment key={`${String(index)}${word}`}>
      <span className={styles.word}>{word}</span>{' '}
    </Fragment>
  );
}
