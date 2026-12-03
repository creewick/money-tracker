import styles from '../../ui/Tile/Tile.module.css';

export function TileText({ name, sub }: { name: string; sub: string }): React.JSX.Element {
  return (
    <span className={styles.text}>
      <span className={styles.name}>{name}</span>
      <span className={styles.sub}>{sub}</span>
    </span>
  );
}
