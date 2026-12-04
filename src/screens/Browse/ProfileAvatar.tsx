import { useState } from 'react';
import { currentTelegramUser } from '../../telegram/currentTelegramUser';
import { bindArg } from '../../ui/bindArg';
import { PersonIcon } from '../../ui/icons/PersonIcon';
import styles from './ProfileButton.module.css';

const photoUrl = currentTelegramUser()?.photoUrl ?? null;

export function ProfileAvatar(): React.JSX.Element {
  const [broken, setBroken] = useState(false);
  if (photoUrl === null || broken)
    return <span className={styles.placeholder}>{<PersonIcon />}</span>;
  const onError = bindArg(setBroken, true);
  return <img className={styles.avatar} src={photoUrl} alt="" onError={onError} />;
}
