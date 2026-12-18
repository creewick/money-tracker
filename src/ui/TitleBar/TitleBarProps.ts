import type { ReactNode } from 'react';

export type TitleBarProps = {
  title: string;
  center?: ReactNode;
  accessory?: ReactNode;
  start?: ReactNode;
  end?: ReactNode;
};
