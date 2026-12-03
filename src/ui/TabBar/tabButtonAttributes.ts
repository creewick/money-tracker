import type { ButtonHTMLAttributes } from 'react';
import type { TabButtonProps } from './TabButtonProps';
import styles from './TabBar.module.css';

type ButtonAttributes = ButtonHTMLAttributes<HTMLButtonElement>;

export function tabButtonAttributes<T extends string>(props: TabButtonProps<T>): ButtonAttributes {
  const { tab, active, onSelect } = props;
  return {
    className: styles.tab,
    'aria-current': tab.id === active ? 'page' : undefined,
    onClick: () => {
      onSelect(tab.id);
    },
  };
}
