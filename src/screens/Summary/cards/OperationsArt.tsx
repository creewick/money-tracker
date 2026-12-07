import type { Category } from '../../../domain/categories/Category';
import { OperationsPicture } from './OperationsPicture';
import type { operationsParts } from './operationsParts';
import styles from './OperationsArt.module.css';

type Props = ReturnType<typeof operationsParts> & { categories: readonly Category[] };

export function OperationsArt(props: Props): React.JSX.Element {
  return (
    <div className={styles.stack}>
      <OperationsPicture {...props} />
    </div>
  );
}
