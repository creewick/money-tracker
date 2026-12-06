import type { SummaryLayout } from '../domain/summaryLayout/SummaryLayout';
import { summaryLayoutState } from './summaryLayoutState';
import { useValueStore } from './useValueStore';

export function useSummaryLayout(): SummaryLayout {
  return useValueStore(summaryLayoutState);
}
