import type { TabBarProps } from './TabBarProps';
import { TabButton } from './TabButton';
import { TabIndicator } from './TabIndicator';
import styles from './TabBar.module.css';

export function TabBar<T extends string>(props: TabBarProps<T>): React.JSX.Element {
  return (
    <nav className={styles.bar} aria-label="Разделы">
      <TabIndicator tabs={props.tabs} active={props.active} />
      {props.tabs.map((tab) => (
        <TabButton key={tab.id} tab={tab} active={props.active} onSelect={props.onSelect} />
      ))}
    </nav>
  );
}
