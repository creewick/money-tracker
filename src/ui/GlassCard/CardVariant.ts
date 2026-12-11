import type { ReactNode } from 'react';

export type CardVariant = {
  children?: ReactNode;
  art?: ReactNode;
  foot?: ReactNode;
  title?: string;
  badge?: string;
  bleed?: boolean;
  side?: boolean;
  bare?: boolean;
  lift?: boolean;
};
