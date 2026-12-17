import type { OverviewInput } from '../../../domain/overview/OverviewInput';
import { lastPrepared } from './lastPrepared';
import type { Prepared } from './Prepared';
import { prepareOverview } from './prepareOverview';

type Task = { input: OverviewInput | null; key: readonly unknown[] };

export function firstPrepared({ input, key }: Task): Prepared | null {
  if (input !== null && lastPrepared.latest() === null) {
    lastPrepared.keep(key, prepareOverview(input));
  }
  return lastPrepared.latest();
}
