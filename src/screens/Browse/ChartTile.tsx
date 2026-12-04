import { useOpenScreen } from '../../app/useOpenScreen';
import type { ChartPage } from './CHART_PAGES';
import { ChartArtIcon } from './ChartArtIcon';
import { TileText } from './TileText';
import styles from '../../ui/Tile/Tile.module.css';

export function ChartTile({ page }: { page: ChartPage }): React.JSX.Element {
  return (
    <button type="button" className={styles.tile} onClick={useOpenScreen(page.screen)}>
      <ChartArtIcon art={page.art} />
      <TileText name={page.title} />
    </button>
  );
}
