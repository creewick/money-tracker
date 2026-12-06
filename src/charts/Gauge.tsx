import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import { GaugeLayers } from './GaugeLayers';
import { shareAngle } from './shareAngle';
import { useForecastReveal } from './useForecastReveal';
import { useGaugeAngle } from './useGaugeAngle';
import styles from './charts.module.css';

const VIEW_BOX = `0 0 ${String(GAUGE_SHAPE.size)} ${String(GAUGE_SHAPE.size)}`;

type Props = { share: number; forecastShare?: number | undefined };

export function Gauge({ share, forecastShare }: Props): React.JSX.Element {
  const target = shareAngle(share);
  const angle = useGaugeAngle(target);
  const revealed = useForecastReveal({ angle, target, forecastShare });
  return (
    <svg className={styles.chart} viewBox={VIEW_BOX} aria-hidden="true">
      <GaugeLayers angle={angle} forecastShare={forecastShare} revealed={revealed} />
    </svg>
  );
}
