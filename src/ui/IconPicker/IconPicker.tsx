import type { IconName } from '../icons/IconName';
import { Wheel } from '../Wheel/Wheel';
import { IconOption } from './IconOption';
import type { IconPickerProps } from './IconPickerProps';

export function IconPicker<T extends IconName>(props: IconPickerProps<T>): React.JSX.Element {
  const { icons, selected, onSelect, color } = props;
  const render = (icon: T, current: boolean): React.JSX.Element => (
    <IconOption icon={icon} color={color} selected={current} />
  );
  const wheel = { items: icons, selected, onSelect, render };
  return <Wheel {...wheel} label={String} />;
}
