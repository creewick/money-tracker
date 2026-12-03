import { ProgressiveBlur } from '../ProgressiveBlur/ProgressiveBlur';
import { TitleAccessory } from './TitleAccessory';
import type { TitleBarProps } from './TitleBarProps';
import { TitleRow } from './TitleRow';
import styles from './TitleBar.module.css';

export function TitleBar({ accessory, ...row }: TitleBarProps): React.JSX.Element {
  return (
    <header className={styles.bar}>
      <ProgressiveBlur />
      <TitleRow {...row} />
      <TitleAccessory>{accessory}</TitleAccessory>
    </header>
  );
}
