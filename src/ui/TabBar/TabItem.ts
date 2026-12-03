import type { ReactNode } from 'react';

export type TabItem<T extends string> = {
  id: T;
  label: string;
  icon: ReactNode;
};
