import { isSwipeBlocked } from './isSwipeBlocked';
import type { SwipeBackGesture } from './SwipeBackGesture';
import type { SwipeTouchListener } from './SwipeTouchListener';
import { touchPoint } from './touchPoint';

type Gesture = SwipeBackGesture;

type Handler = (event: TouchEvent) => void;

export function swipeTouchListeners(surface: HTMLElement, gesture: Gesture): SwipeTouchListener[] {
  const end = (): void => {
    gesture.end();
  };
  return listenerList(starter(surface, gesture), mover(gesture), end);
}

function listenerList(start: Handler, move: Handler, end: Handler): SwipeTouchListener[] {
  return [
    ['touchstart', start],
    ['touchmove', move],
    ['touchend', end],
    ['touchcancel', end],
  ];
}

function starter(surface: HTMLElement, gesture: SwipeBackGesture): (event: TouchEvent) => void {
  return (event) => {
    const point = touchPoint(event);
    if (point === null || isSwipeBlocked(event.target, surface)) gesture.cancel();
    else gesture.begin(point);
  };
}

function mover(gesture: SwipeBackGesture): (event: TouchEvent) => void {
  return (event) => {
    const point = touchPoint(event);
    if (point === null || event.defaultPrevented) {
      gesture.cancel();
      return;
    }
    if (gesture.move(point) && event.cancelable) event.preventDefault();
  };
}
