import type { SearchChip } from '../domain/search/SearchChip';

export type SearchCommands = {
  type: (text: string) => void;
  add: (chip: SearchChip) => void;
  remove: (id: string) => void;
  replace: (chips: readonly SearchChip[]) => void;
};
