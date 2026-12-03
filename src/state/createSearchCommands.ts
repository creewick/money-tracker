import { addSearchChip } from '../domain/search/addSearchChip';
import type { SearchChip } from '../domain/search/SearchChip';
import type { SearchQuery } from '../domain/search/SearchQuery';
import type { SearchCommands } from './SearchCommands';
import type { ValueStore } from './ValueStore';

type Change<A> = (query: SearchQuery, arg: A) => SearchQuery;
type Chips = readonly SearchChip[];

export function createSearchCommands(store: ValueStore<SearchQuery>): SearchCommands {
  const run = runner(store);
  return {
    type: run(withText),
    add: run(withChip),
    remove: run(withoutChip),
    replace: run(withChips),
  };
}

function runner(store: ValueStore<SearchQuery>): <A>(change: Change<A>) => (arg: A) => void {
  return (change) => (arg) => {
    store.set(change(store.get(), arg));
  };
}

const withText: Change<string> = (query, text) => ({ ...query, text });
const withChip: Change<SearchChip> = (q, chip) => ({
  text: '',
  chips: addSearchChip(q.chips, chip),
});
const withoutChip: Change<string> = (q, id) => ({
  ...q,
  chips: q.chips.filter((c) => c.id !== id),
});
const withChips: Change<Chips> = (_, chips) => ({ text: '', chips });
