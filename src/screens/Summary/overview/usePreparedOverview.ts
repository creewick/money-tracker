import { use, useEffect, useReducer } from 'react';
import { afterPaint } from './afterPaint';
import { lastPrepared } from './lastPrepared';
import { OverviewSource } from './OverviewSource';
import type { Prepared } from './Prepared';
import { prepareLater } from './prepareLater';
import { useOverviewKey } from './useOverviewKey';

export function usePreparedOverview(): Prepared | null {
  const input = use(OverviewSource);
  const key = useOverviewKey();
  const [, redraw] = useReducer((turn: number) => turn + 1, 0);
  useEffect(() => afterPaint(prepareLater({ input, key, redraw })));
  return lastPrepared.latest();
}
