import styles from './Browse.module.css';

export function ShowMoreButton({ onClick }: { onClick: () => void }): React.JSX.Element {
  return (
    <button type="button" className={styles.more} onClick={onClick}>
      Показать ещё
    </button>
  );
}
