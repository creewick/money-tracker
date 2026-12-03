import { addSearchChip } from '../domain/search/addSearchChip';
import type { SearchChip } from '../domain/search/SearchChip';
import { searchState } from './searchState';

export const searchActions = {
  type: (text: string): void => {
    searchState.set({ ...searchState.get(), text });
  },
  add: (chip: SearchChip): void => {
    searchState.set({ text: '', chips: addSearchChip(searchState.get().chips, chip) });
  },
  remove: (id: string): void => {
    searchState.set({
      ...searchState.get(),
      chips: searchState.get().chips.filter((c) => c.id !== id),
    });
  },
  replace: (chips: readonly SearchChip[]): void => {
    searchState.set({ text: '', chips });
  },
};
