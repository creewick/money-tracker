type TouchType = 'touchstart' | 'touchmove' | 'touchend' | 'touchcancel';

export type SwipeTouchListener = [type: TouchType, handler: (event: TouchEvent) => void];
