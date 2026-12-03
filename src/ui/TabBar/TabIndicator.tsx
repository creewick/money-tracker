import type { TabItem } from './TabItem';
import styles from './TabBar.module.css';

type TabIndicatorProps<T extends string> = { tabs: readonly TabItem<T>[]; active: T };

export function TabIndicator<T extends string>(props: TabIndicatorProps<T>): React.JSX.Element {
  const index = props.tabs.findIndex((tab) => tab.id === props.active);
  return <span className={styles.indicator} style={{ '--index': index }} aria-hidden="true" />;
}
