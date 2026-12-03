import { cx } from '../cx';
import styles from './GlassCard.module.css';

export function CardPlaceholder(): React.JSX.Element {
  return (
    <>
      <i className={cx(styles.ph, styles.phShort)} />
      <i className={cx(styles.ph, styles.phLarge)} />
      <i className={cx(styles.ph, styles.phMedium)} />
    </>
  );
}
