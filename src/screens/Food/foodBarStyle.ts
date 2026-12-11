import type { CSSProperties } from 'react';

const PERCENT = 100;

export function foodBarStyle(color: string, fill: number): CSSProperties {
  return { width: `${String(fill * PERCENT)}%`, background: color };
}
