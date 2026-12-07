import type { ReactNode } from 'react';
import { CardStack } from '../../../ui/GlassCard/CardStack';
import styles from '../Summary.module.css';

type Props = { header: ReactNode; onEdit: () => void };

export function AllHidden({ header, onEdit }: Props): React.JSX.Element {
  return (
    <CardStack>
      {header}
      <AllHiddenNote onEdit={onEdit} />
    </CardStack>
  );
}

function AllHiddenNote({ onEdit }: Pick<Props, 'onEdit'>): React.JSX.Element {
  return (
    <div className={styles.allHidden}>
      <p>Все карточки скрыты</p>
      <button type="button" className={styles.allHiddenButton} onClick={onEdit}>
        Настроить сводку
      </button>
    </div>
  );
}
