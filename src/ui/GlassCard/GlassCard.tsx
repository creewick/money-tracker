import { cx } from '../cx';
import { CardSurface } from './CardSurface';
import type { GlassCardProps } from './GlassCardProps';
import styles from './GlassCard.module.css';

const DEFAULT_HUE = 250;

export function GlassCard(props: GlassCardProps): React.JSX.Element {
  const look = { '--h': props.hue ?? DEFAULT_HUE, '--k': props.chroma ?? 1 };
  return (
    <div className={cx(styles.wrap, props.warm === true && styles.warm)} style={look}>
      <i className={styles.glow} aria-hidden="true" />
      <CardSurface {...props} />
    </div>
  );
}
