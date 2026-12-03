import type { ReactNode } from 'react';

export type TitleBarProps = {
  title: string;
  accessory?: ReactNode;
  start?: ReactNode;
  end?: ReactNode;
};
