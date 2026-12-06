import type { ReactNode } from 'react';

export type GlassCardProps = {
  title?: string;
  hue?: number;
  chroma?: number;
  warm?: boolean;
  label?: string;
  onOpen?: (() => void) | undefined;
  art?: ReactNode;
  artShape?: 'square' | 'wide' | 'fit';
  foot?: ReactNode;
  footBeside?: boolean;
  children?: ReactNode;
};
