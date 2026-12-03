import styles from '../../ui/Tile/Tile.module.css';

type Props = { name: string; sub?: string };

export function TileText({ name, sub }: Props): React.JSX.Element {
  return (
    <span className={styles.text}>
      <span className={styles.name}>{name}</span>
      {sub === undefined ? null : <span className={styles.sub}>{sub}</span>}
    </span>
  );
}
