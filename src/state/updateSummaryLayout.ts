import { storage } from '../app/storage';
import { saveSummaryLayout } from '../data/saveSummaryLayout';
import type { SummaryLayout } from '../domain/summaryLayout/SummaryLayout';
import { summaryLayoutSaveQueue } from './summaryLayoutSaveQueue';
import { summaryLayoutState } from './summaryLayoutState';

export function updateSummaryLayout(change: (layout: SummaryLayout) => SummaryLayout): void {
  const next = change(summaryLayoutState.get());
  summaryLayoutState.set(next);
  summaryLayoutSaveQueue.push(() => saveSummaryLayout(storage, next));
}
