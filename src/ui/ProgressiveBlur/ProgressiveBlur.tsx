import styles from './ProgressiveBlur.module.css';

const LAYER_COUNT = 4;
const LAYERS = Array.from({ length: LAYER_COUNT }, (_, index) => index);

export function ProgressiveBlur(): React.JSX.Element {
  return (
    <div className={styles.blur} aria-hidden="true">
      {LAYERS.map((layer) => (
        <i key={layer} className={styles.layer} />
      ))}
    </div>
  );
}
