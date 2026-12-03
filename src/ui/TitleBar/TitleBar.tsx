import type { ReactNode } from 'react';
import { ProgressiveBlur } from '../ProgressiveBlur/ProgressiveBlur';
import { TitleAccessory } from './TitleAccessory';
import styles from './TitleBar.module.css';

type TitleBarProps = { title: string; accessory?: ReactNode };

export function TitleBar({ title, accessory }: TitleBarProps): React.JSX.Element {
  return (
    <header className={styles.bar}>
      <ProgressiveBlur />
      <h1 className={styles.titleRow}>{title}</h1>
      <TitleAccessory>{accessory}</TitleAccessory>
    </header>
  );
}
