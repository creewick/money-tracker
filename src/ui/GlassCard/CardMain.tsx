import { CardPlaceholder } from './CardPlaceholder';
import { CardTitle } from './CardTitle';
import type { GlassCardProps } from './GlassCardProps';
import { titleProps } from './titleProps';
import styles from './GlassCard.module.css';

export function CardMain(props: GlassCardProps): React.JSX.Element {
  const { title, children } = props;
  return (
    <div className={styles.main}>
      {title === undefined ? null : <CardTitle {...titleProps(props)}>{title}</CardTitle>}
      {children ?? <CardPlaceholder />}
    </div>
  );
}
