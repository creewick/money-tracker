import { Section } from '../../ui/Section/Section';
import { TileGrid } from '../../ui/Tile/TileGrid';
import { CHART_PAGES, type ChartPage } from './CHART_PAGES';
import { ChartTile } from './ChartTile';
import { RecurringTip } from './RecurringTip';
import { UnsortedTip } from './UnsortedTip';

type Props = { pages?: readonly ChartPage[] };

export function ChartsSection({ pages = CHART_PAGES }: Props): React.JSX.Element | null {
  if (pages.length === 0) return null;
  const tiles = pages.map((page) => <ChartTile key={page.art} page={page} />);
  const tips =
    pages === CHART_PAGES ? [<UnsortedTip key="unsorted" />, <RecurringTip key="recurring" />] : [];
  return <Section title="Графики">{<TileGrid>{[...tiles, ...tips]}</TileGrid>}</Section>;
}
