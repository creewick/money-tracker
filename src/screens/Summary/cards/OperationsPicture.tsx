import type { Category } from '../../../domain/categories/Category';
import { MissingChip } from './MissingChip';
import { OperationChips } from './OperationChips';
import type { operationsParts } from './operationsParts';
import { UnknownChip } from './UnknownChip';
import styles from './OperationsArt.module.css';

const SORTED_CHIPS = 3;
const STALE_CHIPS = 2;

type Props = ReturnType<typeof operationsParts> & { categories: readonly Category[] };

export function OperationsPicture({ state, ...chips }: Props): React.JSX.Element {
  if (state.kind === 'empty') return <MissingChip />;
  if (state.kind === 'unsorted') return <UnsortedPicture count={state.count} />;
  if (state.kind === 'sorted') return <SortedPicture {...chips} />;
  return <StalePicture {...chips} />;
}

function StalePicture(chips: Omit<Props, 'state'>): React.JSX.Element {
  return (
    <span className={styles.cluster}>
      <OperationChips {...chips} count={STALE_CHIPS} />
      <MissingChip />
    </span>
  );
}

function SortedPicture(chips: Omit<Props, 'state'>): React.JSX.Element {
  return (
    <span className={styles.cluster}>
      <OperationChips {...chips} count={SORTED_CHIPS} />
    </span>
  );
}

function UnsortedPicture({ count }: { count: number }): React.JSX.Element {
  return (
    <span className={styles.counted}>
      <UnknownChip />
      <span className={styles.badge}>{count}</span>
    </span>
  );
}
