import type { ReactNode } from 'react';
import type { IconName } from '../icons/IconName';

export type GlassCardProps = {
  id?: string;
  title?: string;
  icon?: IconName;
  badge?: string;
  tinted?: boolean;
  hue?: number;
  chroma?: number;
  warm?: boolean;
  label?: string;
  onOpen?: (() => void) | undefined;
  art?: ReactNode;
  artShape?: 'square' | 'wide' | 'fit' | 'spaced' | 'none';
  foot?: ReactNode;
  footBeside?: boolean;
  children?: ReactNode;
};
