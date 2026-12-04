import { chartArcPath } from './chartArcPath';
import styles from './ChartArt.module.css';

const RADIUS = 11;
const ARCS = [
  { from: 4, to: 170, hue: 190 },
  { from: 190, to: 260, hue: 45 },
  { from: 280, to: 340, hue: 145 },
];

export function ChartArtCategories(): React.JSX.Element {
  const arc = ({ from, to, hue }: (typeof ARCS)[number]): React.JSX.Element => {
    const style = { stroke: `oklch(0.68 0.2 ${String(hue)})` };
    return (
      <path key={hue} className={styles.arc} style={style} d={chartArcPath(RADIUS, from, to)} />
    );
  };
  return <>{ARCS.map(arc)}</>;
}
