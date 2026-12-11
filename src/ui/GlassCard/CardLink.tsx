import type { ReactNode } from 'react';
import { cx } from '../cx';
import styles from './GlassCard.module.css';

type CardLinkProps = { label: string | undefined; onOpen: () => void; children: ReactNode };

const LINK_CLASS = cx(styles.card, styles.link);

export function CardLink({ label, onOpen, children }: CardLinkProps): React.JSX.Element {
  return (
    <button type="button" className={LINK_CLASS} aria-label={label} onClick={onOpen}>
      {children}
    </button>
  );
}
