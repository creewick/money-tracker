import { ChevronIcon } from '../icons/ChevronIcon';
import type { CardTitleProps } from './CardTitleProps';
import { TitleBadge } from './TitleBadge';
import { TitleIcon } from './TitleIcon';
import styles from './GlassCard.module.css';

export function CardTitle(props: CardTitleProps): React.JSX.Element {
  return (
    <span className={styles.title} data-tinted={props.tinted}>
      <TitleIcon name={props.icon} />
      {props.children}
      {props.chevron ? <ChevronIcon className={styles.chevron} /> : null}
      <TitleBadge text={props.badge} />
    </span>
  );
}
