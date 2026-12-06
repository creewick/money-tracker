import type { FoodGaugeData } from '../domain/food/FoodGaugeData';
import { foodAngle } from './foodAngle';
import { FoodGaugeLayers } from './FoodGaugeLayers';
import { GAUGE_VIEW_BOX } from './GAUGE_VIEW_BOX';
import { useGaugeAngle } from './useGaugeAngle';
import styles from './charts.module.css';

export function FoodGauge({ gauge }: { gauge: FoodGaugeData }): React.JSX.Element {
  const target = foodAngle(gauge.share);
  const angle = useGaugeAngle(target);
  return (
    <svg className={styles.chart} viewBox={GAUGE_VIEW_BOX} aria-hidden="true">
      <FoodGaugeLayers gauge={gauge} angle={angle} target={target} />
    </svg>
  );
}
