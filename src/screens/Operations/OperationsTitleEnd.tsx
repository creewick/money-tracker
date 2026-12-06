import { FilterBar } from './FilterBar';
import { UploadStatementButton } from './UploadStatementButton';
import type { ViewProps } from './ViewProps';
import styles from './Operations.module.css';

export function OperationsTitleEnd(view: ViewProps): React.JSX.Element {
  return (
    <div className={styles.titleEnd}>
      {view.wide ? <FilterBar {...view} /> : null}
      <UploadStatementButton />
    </div>
  );
}
