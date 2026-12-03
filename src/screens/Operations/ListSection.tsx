import { FilterBar } from './FilterBar';
import { FilteredOperations } from './FilteredOperations';
import type { ViewProps } from './ViewProps';
import styles from './Operations.module.css';

export function ListSection(props: ViewProps): React.JSX.Element {
  const { range, filter, data } = props;
  return (
    <section className={styles.listSection} data-wide={props.wide}>
      {props.wide ? null : <FilterBar {...props} />}
      <FilteredOperations records={range.records} filter={filter} today={data.today} />
    </section>
  );
}
