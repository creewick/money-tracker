import { GAUGE_VIEW_BOX } from './GAUGE_VIEW_BOX';
import { GaugeLayers } from './GaugeLayers';
import { shareAngle } from './shareAngle';
import { useForecastReveal } from './useForecastReveal';
import { useGaugeAngle } from './useGaugeAngle';
import styles from './charts.module.css';

type Props = { share: number; forecastShare?: number | undefined };

export function Gauge({ share, forecastShare }: Props): React.JSX.Element {
  const target = shareAngle(share);
  const angle = useGaugeAngle(target);
  const revealed = useForecastReveal({ angle, target, forecastShare });
  return (
    <svg className={styles.chart} viewBox={GAUGE_VIEW_BOX} aria-hidden="true">
      <GaugeLayers angle={angle} forecastShare={forecastShare} revealed={revealed} />
    </svg>
  );
}
