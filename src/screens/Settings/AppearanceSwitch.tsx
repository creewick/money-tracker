import { useAppearance } from '../../state/useAppearance';
import { updateAppearance } from '../../state/updateAppearance';
import { hapticSelection } from '../../telegram/hapticSelection';
import { SwitchField } from '../../ui/Form/SwitchField';
import type { AppearanceSwitchProps } from './AppearanceSwitchProps';

export function AppearanceSwitch({ field, label }: AppearanceSwitchProps): React.JSX.Element {
  const appearance = useAppearance();
  const toggle = (checked: boolean): void => {
    hapticSelection();
    updateAppearance({ ...appearance, [field]: checked });
  };
  return <SwitchField label={label} checked={appearance[field]} onChange={toggle} />;
}
