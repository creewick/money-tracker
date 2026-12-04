import type { PasscodeEntry } from './PasscodeEntry';
import { PasscodeDots } from './PasscodeDots';
import styles from './Passcode.module.css';

type Props = { title: string; message: string | null; entry: PasscodeEntry };

export function PasscodeHeader({ title, message, entry }: Props): React.JSX.Element {
  const dots = { filled: entry.code.length, shaking: entry.shaking, onShaken: entry.stopShaking };
  return (
    <div className={styles.header}>
      <h1 className={styles.title}>{title}</h1>
      <PasscodeDots {...dots} />
      <p className={styles.message}>{message}</p>
    </div>
  );
}
