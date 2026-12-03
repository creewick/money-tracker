import type { TextItem } from './TextItem';

export type TextLine = { page: number; y: number; items: readonly TextItem[]; text: string };
