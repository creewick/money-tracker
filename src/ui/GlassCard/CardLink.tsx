import type { ReactNode } from 'react';
import { cx } from '../cx';
import type { CardLook } from './CardLook';
import styles from './GlassCard.module.css';

type CardLinkProps = {
  label: string | undefined;
  onOpen: () => void;
  look: CardLook;
  children: ReactNode;
};

const LINK_CLASS = cx(styles.card, styles.link);

export function CardLink({ label, onOpen, look, children }: CardLinkProps): React.JSX.Element {
  const attributes = { className: LINK_CLASS, 'aria-label': label };
  const data = { 'data-size': look.size, 'data-side': look.side };
  return (
    <button type="button" {...attributes} {...data} onClick={onOpen}>
      {children}
    </button>
  );
}
