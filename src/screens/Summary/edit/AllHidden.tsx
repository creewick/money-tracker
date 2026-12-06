import styles from '../Summary.module.css';

export function AllHidden({ onEdit }: { onEdit: () => void }): React.JSX.Element {
  return (
    <div className={styles.allHidden}>
      <p>Все карточки скрыты</p>
      <button type="button" className={styles.allHiddenButton} onClick={onEdit}>
        Настроить сводку
      </button>
    </div>
  );
}
