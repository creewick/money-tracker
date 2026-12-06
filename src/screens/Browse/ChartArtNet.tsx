import { ChartArtBars } from './ChartArtBars';

const BARS = [{ height: 8 }, { height: 15 }, { height: 11 }, { height: 21 }];

export function ChartArtNet(): React.JSX.Element {
  return <ChartArtBars bars={BARS} color="var(--bal)" />;
}
