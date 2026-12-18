import type { PillItem } from './PillItem';

export type PillProps = {
  items: readonly PillItem[];
  index: number;
  onIndex: (index: number) => void;
};
