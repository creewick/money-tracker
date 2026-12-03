import type { CSSProperties } from 'react';

export type ColumnItem = {
  key: string;
  label: string;
  value: string;
  dot?: string;
  tint?: CSSProperties;
  dim?: boolean;
};
