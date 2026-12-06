import type { ShapePath } from './ShapePath';
import styles from './ruleRings.module.css';

type Props = { shape: ShapePath; color: string };

export function RuleRingShape({ shape, color }: Props): React.JSX.Element {
  const { d, width } = shape;
  return <path className={styles.shape} d={d} strokeWidth={width} style={{ '--c': color }} />;
}
