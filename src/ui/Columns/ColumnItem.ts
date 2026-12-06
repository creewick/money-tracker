import type { CSSProperties } from 'react';

export type ColumnItem = {
  key: string;
  label: string;
  value: string;
  unit?: string;
  tint?: CSSProperties;
};
