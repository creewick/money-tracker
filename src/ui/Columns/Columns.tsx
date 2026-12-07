import type { ColumnItem } from './ColumnItem';
import { ColumnView } from './ColumnView';
import styles from './Columns.module.css';

const MAX_COLUMNS = 3;

type Props = { items: readonly ColumnItem[]; max?: number; compact?: boolean; large?: boolean };

export function Columns({ items, max = MAX_COLUMNS, ...size }: Props): React.JSX.Element {
  const columns = items.map((item) => <ColumnView key={item.key} item={item} />);
  return <div {...gridAttributes(Math.min(items.length, max), size)}>{columns}</div>;
}

function gridAttributes(count: number, { compact, large }: Pick<Props, 'compact' | 'large'>) {
  const style = { '--n': count };
  return { className: styles.columns, style, 'data-compact': compact, 'data-large': large };
}
