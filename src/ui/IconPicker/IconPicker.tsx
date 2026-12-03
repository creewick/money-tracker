import type { IconName } from '../icons/IconName';
import { paletteStyle } from '../paletteStyle';
import { IconOption } from './IconOption';
import type { IconPickerProps } from './IconPickerProps';
import styles from './IconPicker.module.css';

export function IconPicker<T extends IconName>(props: IconPickerProps<T>): React.JSX.Element {
  return (
    <div className={styles.grid} style={paletteStyle(props.color)}>
      {props.icons.map((icon) => (
        <IconOption key={icon} icon={icon} picker={props} />
      ))}
    </div>
  );
}
