import type { IconName } from '../icons/IconName';

export type SegmentOption<T extends string> = {
  value: T;
  label: string;
  badge?: number;
  icon?: IconName;
};
