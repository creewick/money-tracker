import { InfoIcon } from '../icons/InfoIcon';
import type { InfoHandler } from './InfoHandler';
import { pressInfo } from './pressInfo';
import styles from './Form.module.css';

const LABEL = 'Пояснение';

export function InfoButton({ onClick }: { onClick: InfoHandler }): React.JSX.Element {
  const attributes = { type: 'button', className: styles.info, 'aria-label': LABEL } as const;
  return (
    <button {...attributes} onClick={pressInfo(onClick)}>
      <InfoIcon />
    </button>
  );
}
