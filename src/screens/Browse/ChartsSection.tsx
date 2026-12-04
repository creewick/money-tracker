import { Section } from '../../ui/Section/Section';
import { TileGrid } from '../../ui/Tile/TileGrid';
import { CHART_PAGES, type ChartPage } from './CHART_PAGES';
import { ChartTile } from './ChartTile';

type Props = { pages?: readonly ChartPage[] };

/** Страницы с графиками: все или найденные поиском. */
export function ChartsSection({ pages = CHART_PAGES }: Props): React.JSX.Element | null {
  if (pages.length === 0) return null;
  const tiles = pages.map((page) => <ChartTile key={page.art} page={page} />);
  return <Section title="Графики">{<TileGrid>{tiles}</TileGrid>}</Section>;
}
