import type { ReactNode } from 'react';

export type GlassCardProps = {
  title?: string;
  hue?: number;
  chroma?: number;
  warm?: boolean;
  label?: string;
  onOpen?: () => void;
  art?: ReactNode;
  foot?: ReactNode;
  children?: ReactNode;
};
