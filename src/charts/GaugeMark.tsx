import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import { gaugeHue } from './gaugeHue';
import { gaugePoint } from './gaugePoint';
import styles from './charts.module.css';

type Props = { angle: number; forecast?: boolean; visible?: boolean };

export function GaugeMark({ angle, forecast = false, visible = true }: Props): React.JSX.Element {
  const { x, y } = gaugePoint(angle);
  const r = forecast ? GAUGE_SHAPE.forecastMarkRadius : GAUGE_SHAPE.markRadius;
  const fill = `oklch(var(--mk-l) var(--mk-c) ${String(gaugeHue(angle))})`;
  const className = forecast ? styles.gaugeForecastMark : undefined;
  return (
    <circle className={className} cx={x} cy={y} r={r} style={{ fill }} data-visible={visible} />
  );
}
