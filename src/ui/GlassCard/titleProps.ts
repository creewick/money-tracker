import type { CardTitleProps } from './CardTitleProps';
import type { GlassCardProps } from './GlassCardProps';

export function titleProps(card: GlassCardProps): Omit<CardTitleProps, 'children'> {
  const { icon, badge, onOpen } = card;
  return { icon, badge, chevron: onOpen !== undefined, tinted: card.tinted === true };
}
