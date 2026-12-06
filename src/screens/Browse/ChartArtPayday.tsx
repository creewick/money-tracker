import { ChartArtArcs } from './ChartArtArcs';

const ARCS = [{ from: 10, to: 290, color: 'var(--orange)' }];

export function ChartArtPayday(): React.JSX.Element {
  return <ChartArtArcs arcs={ARCS} />;
}
