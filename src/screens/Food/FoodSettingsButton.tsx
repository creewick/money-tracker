import { useOpenScreen } from '../../app/useOpenScreen';
import { SettingsIcon } from '../../ui/icons/SettingsIcon';
import { FOOD_SETTINGS_BUTTON } from './FOOD_SETTINGS_BUTTON';

export function FoodSettingsButton(): React.JSX.Element {
  const open = useOpenScreen({ name: 'foodSettings' });
  return (
    <button {...FOOD_SETTINGS_BUTTON} onClick={open}>
      <SettingsIcon />
    </button>
  );
}
