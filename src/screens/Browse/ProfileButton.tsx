import { useOpenScreen } from '../../app/useOpenScreen';
import { ProfileAvatar } from './ProfileAvatar';
import styles from './ProfileButton.module.css';

const BUTTON = { type: 'button', className: styles.button, 'aria-label': 'Настройки' } as const;

export function ProfileButton(): React.JSX.Element {
  const open = useOpenScreen({ name: 'settings' });
  return (
    <button {...BUTTON} onClick={open} data-glass>
      <ProfileAvatar />
    </button>
  );
}
