import styles from './Categories.module.css';

export function HeroSum({ text, unit }: { text: string; unit: boolean }): React.JSX.Element {
  return (
    <span className={styles.sum} style={{ '--chars': text.length }}>
      {text}
      {unit ? <span className={styles.sumUnit}>₸</span> : null}
    </span>
  );
}
