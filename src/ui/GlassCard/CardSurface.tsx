import type { CardSize } from '../../domain/summaryLayout/CardSize';
import { CardContent } from './CardContent';
import { CardLink } from './CardLink';
import { CardShell } from './CardShell';
import type { GlassCardProps } from './GlassCardProps';

export function CardSurface(props: GlassCardProps & { size: CardSize }): React.JSX.Element {
  const content = <CardContent {...props} />;
  const look = { size: props.size, side: props.side === true };
  if (props.onOpen === undefined) return <CardShell look={look}>{content}</CardShell>;
  const { label, onOpen } = { ...props, onOpen: props.onOpen };
  return <CardLink {...{ label, onOpen, look }}>{content}</CardLink>;
}
