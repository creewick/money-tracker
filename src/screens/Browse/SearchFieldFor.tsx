import type { SearchSession } from '../../state/SearchSession';
import { SearchField } from '../../ui/SearchField/SearchField';

export function SearchFieldFor({ search }: { search: SearchSession }): React.JSX.Element {
  const { type, remove, replace } = search.actions;
  const clear = (): void => {
    replace([]);
  };
  return <SearchField query={search.query} onType={type} onRemove={remove} onClear={clear} />;
}
