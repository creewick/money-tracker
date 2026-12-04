import type { ReactNode } from 'react';

export type PaydayStatProps = {
  label: ReactNode;
  value: string;
  color: string;
  negative?: boolean;
};
