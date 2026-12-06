import { ChartArtArcs } from './ChartArtArcs';

const ARCS = [
  { from: 20, to: 200, color: 'var(--green)' },
  { from: 215, to: 340, color: 'var(--blue)' },
];

export function ChartArtIncomeExpense(): React.JSX.Element {
  return <ChartArtArcs arcs={ARCS} />;
}
