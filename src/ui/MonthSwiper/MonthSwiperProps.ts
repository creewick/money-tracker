import type { ReactNode } from 'react';

export type MonthSwiperProps = {
  months: readonly string[];
  selected: string;
  onSelect: (month: string) => void;
  page: (month: string) => ReactNode;
  fullHeight?: boolean;
};
