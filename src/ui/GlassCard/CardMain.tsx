import { CardPlaceholder } from './CardPlaceholder';
import { CardTitle } from './CardTitle';
import type { GlassCardProps } from './GlassCardProps';
import styles from './GlassCard.module.css';

export function CardMain({ title, onOpen, children }: GlassCardProps): React.JSX.Element {
  return (
    <div className={styles.main}>
      {title === undefined ? null : <CardTitle chevron={onOpen !== undefined}>{title}</CardTitle>}
      {children ?? <CardPlaceholder />}
    </div>
  );
}
