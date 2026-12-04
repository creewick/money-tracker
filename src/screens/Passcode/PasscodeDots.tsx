import { PASSCODE } from '../../domain/passcode/PASSCODE';
import styles from './Passcode.module.css';

type Props = { filled: number; shaking: boolean; onShaken: () => void };

const DOTS = Array.from({ length: PASSCODE.length }, (_, index) => index);

export function PasscodeDots({ filled, shaking, onShaken }: Props): React.JSX.Element {
  return (
    <div className={styles.dots} data-shaking={shaking} onAnimationEnd={onShaken}>
      {DOTS.map((index) => (
        <span key={index} className={styles.dot} data-filled={index < filled} />
      ))}
    </div>
  );
}
