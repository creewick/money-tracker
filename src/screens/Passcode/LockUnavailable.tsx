import { startLock } from '../../state/lock/startLock';
import styles from './Passcode.module.css';

const retry = (): void => {
  void startLock();
};

export function LockUnavailable(): React.JSX.Element {
  return (
    <div className={styles.pad}>
      <p className={styles.message}>Не удалось проверить код-пароль: нет связи с Telegram</p>
      <button type="button" className={styles.link} onClick={retry}>
        Повторить
      </button>
    </div>
  );
}
