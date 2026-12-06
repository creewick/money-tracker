import { ChartArtArcs } from './ChartArtArcs';

const ARCS = [
  { from: 20, to: 190, color: 'var(--green)' },
  { from: 205, to: 285, color: 'var(--orange)' },
  { from: 298, to: 340, color: 'var(--red)' },
];

export function ChartArtFood(): React.JSX.Element {
  return <ChartArtArcs arcs={ARCS} />;
}
