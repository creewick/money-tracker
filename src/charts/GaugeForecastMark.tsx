import { forecastMarkStyle } from './forecastMarkStyle';
import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import type { GaugeRun } from './GaugeRun';
import { gaugePoint } from './gaugePoint';
import { shareAngle } from './shareAngle';
import styles from './gauge.module.css';

type Props = { share: number | undefined; run: GaugeRun };

export function GaugeForecastMark({ share, run }: Props): React.JSX.Element | null {
  if (share === undefined) return null;
  const { x, y } = gaugePoint(shareAngle(share));
  const style = forecastMarkStyle(run, shareAngle(share));
  const r = GAUGE_SHAPE.forecastMarkRadius;
  return <circle className={styles.forecastMark} cx={x} cy={y} r={r} style={style} />;
}
