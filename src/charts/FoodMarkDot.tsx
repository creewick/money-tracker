import { cx } from '../ui/cx';
import type { FoodSide } from './FoodSide';
import { GAUGE_MARK_SHAPE } from './GAUGE_MARK_SHAPE';
import { GaugeTurn } from './GaugeTurn';
import styles from './gauge.module.css';

type Props = { side: FoodSide; phase?: string | undefined; cross?: number | null };

export function FoodMarkDot({ side, phase, cross = null }: Props): React.JSX.Element {
  const color = side === 'delivery' ? styles.markDelivery : styles.markGroceries;
  const style = { '--cross': `${String(cross ?? 0)}s` };
  return (
    <GaugeTurn>
      <circle className={cx(color, phase)} style={style} {...GAUGE_MARK_SHAPE} />
    </GaugeTurn>
  );
}
