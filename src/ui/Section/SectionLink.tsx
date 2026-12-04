import styles from './Section.module.css';

type Props = { label: string; onClick: () => void };

/** Текстовая ссылка справа в заголовке раздела («Все»). */
export function SectionLink({ label, onClick }: Props): React.JSX.Element {
  return (
    <button type="button" className={styles.link} onClick={onClick}>
      {label}
    </button>
  );
}
