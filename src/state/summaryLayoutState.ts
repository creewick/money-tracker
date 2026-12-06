import { EMPTY_SUMMARY_LAYOUT } from '../domain/summaryLayout/EMPTY_SUMMARY_LAYOUT';
import type { SummaryLayout } from '../domain/summaryLayout/SummaryLayout';
import { createValueStore } from './createValueStore';

export const summaryLayoutState = createValueStore<SummaryLayout>(EMPTY_SUMMARY_LAYOUT);
