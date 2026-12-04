import { confirmForgottenPasscode } from './confirmForgottenPasscode';
import styles from './Passcode.module.css';

const forget = (): void => {
  void confirmForgottenPasscode();
};

export function ForgotPasscodeLink(): React.JSX.Element {
  return (
    <button type="button" className={styles.link} onClick={forget}>
      Забыли код-пароль?
    </button>
  );
}
