import styles from './ChartArt.module.css';

export function ChartArtBalance(): React.JSX.Element {
  return (
    <>
      <path className={styles.balanceFill} d="M3 23 L9 18 L14 21 L21 9 L29 13 L29 30 L3 30 Z" />
      <path className={styles.balanceLine} d="M3 23 L9 18 L14 21 L21 9 L29 13" />
      <circle className={styles.balanceDot} cx="29" cy="13" r="2.6" />
    </>
  );
}
