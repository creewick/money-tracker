import type { ArtArc } from './ArtArc';
import { ChartArtArc } from './ChartArtArc';

export function ChartArtArcs({ arcs }: { arcs: readonly ArtArc[] }): React.JSX.Element {
  return (
    <>
      {arcs.map((arc) => (
        <ChartArtArc key={arc.color} arc={arc} />
      ))}
    </>
  );
}
