import { tabButtonAttributes } from './tabButtonAttributes';
import type { TabButtonProps } from './TabButtonProps';

export function TabButton<T extends string>(props: TabButtonProps<T>): React.JSX.Element {
  return (
    <button type="button" {...tabButtonAttributes(props)}>
      {props.tab.icon}
      <span>{props.tab.label}</span>
    </button>
  );
}
