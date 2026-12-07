import { MinusIcon } from '../icons/MinusIcon';
import styles from './Reorder.module.css';

type Props = { label: string; onClick: () => void };

function keepFromDrag(event: React.PointerEvent): void {
  event.stopPropagation();
}

export function RemoveBadge({ label, onClick }: Props): React.JSX.Element {
  const button = { type: 'button', className: styles.badge, 'aria-label': label } as const;
  return (
    <button {...button} onClick={onClick} onPointerDown={keepFromDrag}>
      <MinusIcon />
    </button>
  );
}
