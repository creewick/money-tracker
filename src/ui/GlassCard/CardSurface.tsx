import { CardContent } from './CardContent';
import { CardLink } from './CardLink';
import type { GlassCardProps } from './GlassCardProps';
import styles from './GlassCard.module.css';

export function CardSurface(props: GlassCardProps): React.JSX.Element {
  const content = <CardContent {...props} />;
  if (props.onOpen === undefined) return <div className={styles.card}>{content}</div>;
  return (
    <CardLink label={props.label} onOpen={props.onOpen}>
      {content}
    </CardLink>
  );
}
