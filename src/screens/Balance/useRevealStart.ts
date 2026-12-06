import { useState } from 'react';
import type { ChartMode } from '../../domain/periods/ChartMode';

export function useRevealStart(mode: ChartMode, from: string): string {
  const [start, setStart] = useState({ mode, from });
  if (start.mode !== mode) setStart({ mode, from });
  return start.mode === mode ? start.from : from;
}
