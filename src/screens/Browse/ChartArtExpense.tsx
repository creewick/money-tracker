import { ChartArtBars } from './ChartArtBars';

const BARS = [{ height: 20 }, { height: 13 }, { height: 22 }, { height: 16 }];

export function ChartArtExpense(): React.JSX.Element {
  return <ChartArtBars bars={BARS} color="var(--blue)" />;
}
