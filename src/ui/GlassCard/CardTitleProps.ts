import type { ReactNode } from 'react';
import type { IconName } from '../icons/IconName';

export type CardTitleProps = {
  chevron: boolean;
  icon: IconName | undefined;
  badge: string | undefined;
  tinted: boolean;
  children: ReactNode;
};
