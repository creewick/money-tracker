import { ChartArtArcs } from './ChartArtArcs';

const ARCS = [
  { from: 8, to: 172, color: 'var(--r-need)' },
  { from: 188, to: 252, color: 'var(--r-save)' },
  { from: 268, to: 352, color: 'var(--r-want)' },
];

export function ChartArtRule(): React.JSX.Element {
  return <ChartArtArcs arcs={ARCS} />;
}
