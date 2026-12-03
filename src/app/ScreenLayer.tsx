import type { AnimationEvent } from 'react';
import type { Screen } from './Screen';
import { ScreenView } from './ScreenView';
import styles from './ScreenLayer.module.css';

type Props = { screen: Screen; motion: 'enter' | 'leave'; onDone?: () => void };

export function ScreenLayer({ screen, motion, onDone }: Props): React.JSX.Element {
  const finish = (event: AnimationEvent): void => {
    if (event.target === event.currentTarget) onDone?.();
  };
  return (
    <div className={styles.layer} data-motion={motion} onAnimationEnd={finish}>
      {<ScreenView screen={screen} />}
    </div>
  );
}
