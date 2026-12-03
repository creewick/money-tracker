import { useMemo } from 'react';
import type { HintGroup } from '../../domain/search/HintGroup';
import { searchHints } from '../../domain/search/searchHints';
import { useHintSources } from './useHintSources';

export function useSearchHints(text: string): HintGroup[] {
  const sources = useHintSources();
  return useMemo(() => (text.trim() === '' ? [] : searchHints(text, sources)), [text, sources]);
}
