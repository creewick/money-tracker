import { scrollBehavior } from '../scrollBehavior';
import { scrollerStack } from './scrollerStack';

export function scrollTopToStart(): boolean {
  const scroller = scrollerStack.top();
  if (scroller === null || scroller.scrollTop <= 0) return false;
  scroller.scrollTo({ top: 0, behavior: scrollBehavior() });
  return true;
}
