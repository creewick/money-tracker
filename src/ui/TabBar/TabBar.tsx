import type { TabBarProps } from './TabBarProps';
import { TabButtons } from './TabButtons';
import { useTabFold } from './useTabFold';
import { useTabIndicator } from './useTabIndicator';
import styles from './TabBar.module.css';

export function TabBar<T extends string>(props: TabBarProps<T>): React.JSX.Element {
  const { barRef, indicatorRef } = useTabIndicator(props.active);
  const { folded, onSelect } = useTabFold(barRef, props.onSelect);
  return (
    <nav ref={barRef} className={styles.bar} aria-label="Разделы" data-glass data-folded={folded}>
      <span ref={indicatorRef} className={styles.indicator} aria-hidden="true" />
      <TabButtons {...props} onSelect={onSelect} />
    </nav>
  );
}
