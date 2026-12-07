import { toggleCardHidden } from '../../../domain/summaryLayout/toggleCardHidden';
import { updateSummaryLayout } from '../../../state/updateSummaryLayout';
import { MinusIcon } from '../../../ui/icons/MinusIcon';
import { PlusIcon } from '../../../ui/icons/PlusIcon';
import styles from '../../../ui/Reorder/Reorder.module.css';

type Props = { id: string; hidden: boolean };

function toggler(id: string): () => void {
  return () => {
    updateSummaryLayout((layout) => toggleCardHidden(layout, id));
  };
}

export function HideBadge({ id, hidden }: Props): React.JSX.Element {
  const label = hidden ? 'Вернуть на сводку' : 'Скрыть со сводки';
  return (
    <button type="button" className={styles.badge} aria-label={label} onClick={toggler(id)}>
      {hidden ? <PlusIcon /> : <MinusIcon />}
    </button>
  );
}
