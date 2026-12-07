import type { ReactNode } from 'react';
import { CloseTooltip } from './CloseTooltip';
import { TooltipWords } from './TooltipWords';
import styles from './Tooltip.module.css';

type Props = { icon: ReactNode; title: string; text: string; onClose: () => void };

export function Tooltip({ icon, onClose, ...words }: Props): React.JSX.Element {
  return (
    <div className={styles.tooltip} role="note">
      <span className={styles.pane} />
      <span className={styles.icon}>{icon}</span>
      <TooltipWords {...words} />
      <CloseTooltip onClose={onClose} />
    </div>
  );
}
