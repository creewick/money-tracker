import type { AnimationEvent } from 'react';
import { useSwipeBack } from '../ui/swipeBack/useSwipeBack';
import type { Screen } from './Screen';
import { ScreenView } from './ScreenView';
import styles from './ScreenLayer.module.css';
import { useNavigation } from './useNavigation';

type Props = { screen: Screen; motion: 'enter' | 'leave'; onDone?: () => void };

export function ScreenLayer({ screen, motion, onDone }: Props): React.JSX.Element {
  const { dismiss } = useNavigation();
  const ref = useSwipeBack(motion === 'enter' ? dismiss : null);
  return (
    <div ref={ref} className={styles.layer} data-motion={motion} onAnimationEnd={finisher(onDone)}>
      {<ScreenView screen={screen} />}
    </div>
  );
}

function finisher(onDone: (() => void) | undefined): (event: AnimationEvent) => void {
  return (event) => {
    if (event.target === event.currentTarget) onDone?.();
  };
}
