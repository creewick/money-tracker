import { ChartArtBars } from './ChartArtBars';

const BARS = [{ height: 12 }, { height: 18 }, { height: 15 }, { height: 24 }];

export function ChartArtIncome(): React.JSX.Element {
  return <ChartArtBars bars={BARS} color="var(--green)" />;
}
