import type { TabBarProps } from './TabBarProps';
import { TabButton } from './TabButton';

export function TabButtons<T extends string>(props: TabBarProps<T>): React.JSX.Element {
  return (
    <>
      {props.tabs.map((tab) => (
        <TabButton key={tab.id} tab={tab} active={props.active} onSelect={props.onSelect} />
      ))}
    </>
  );
}
