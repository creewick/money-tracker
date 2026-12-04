import type { SearchSession } from '../../state/SearchSession';
import { ProfileButton } from './ProfileButton';
import { SearchFieldFor } from './SearchFieldFor';
import styles from './Browse.module.css';

export function SearchRow({ search }: { search: SearchSession }): React.JSX.Element {
  return (
    <div className={styles.searchRow} data-tab-search>
      <SearchFieldFor search={search} />
      <ProfileButton />
    </div>
  );
}
