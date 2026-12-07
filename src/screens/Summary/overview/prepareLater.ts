import type { OverviewInput } from '../../../domain/overview/OverviewInput';
import { lastPrepared } from './lastPrepared';
import { prepareOverview } from './prepareOverview';

type Task = { input: OverviewInput | null; key: readonly unknown[]; redraw: () => void };

export function prepareLater({ input, key, redraw }: Task): () => void {
  return () => {
    if (input === null || lastPrepared.isFresh(key)) return;
    lastPrepared.keep(key, prepareOverview(input));
    redraw();
  };
}
