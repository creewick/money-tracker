import { ChartArtBars } from './ChartArtBars';

const BARS = [{ height: 8 }, { height: 12 }, { height: 17 }, { height: 24 }];

export function ChartArtSavings(): React.JSX.Element {
  return <ChartArtBars bars={BARS} color="var(--green)" />;
}
