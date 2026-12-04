import { describe, expect, it } from 'vitest';
import { SwipeBackGesture } from './SwipeBackGesture';
import type { SwipeView } from './SwipeView';

function recordingView(): { view: SwipeView; calls: string[] } {
  const calls: string[] = [];
  const view: SwipeView = {
    width: () => 400,
    drag: (offset) => calls.push(`drag ${String(offset)}`),
    settle: () => calls.push('settle'),
    dismiss: () => calls.push('dismiss'),
  };
  return { view, calls };
}

const at = (x: number, y: number, time: number) => ({ x, y, time });

describe('SwipeBackGesture', () => {
  it('ведёт страницу за пальцем и закрывает её за порогом', () => {
    const { view, calls } = recordingView();
    const gesture = new SwipeBackGesture(view);
    gesture.begin(at(10, 100, 0));
    expect(gesture.move(at(14, 101, 10))).toBe(false);
    expect(gesture.move(at(40, 102, 100))).toBe(true);
    expect(gesture.move(at(260, 102, 1000))).toBe(true);
    gesture.end();
    expect(calls).toEqual(['drag 30', 'drag 250', 'dismiss']);
  });

  it('возвращает страницу, если отпустили рано', () => {
    const { view, calls } = recordingView();
    const gesture = new SwipeBackGesture(view);
    gesture.begin(at(0, 0, 0));
    gesture.move(at(60, 0, 1000));
    gesture.end();
    expect(calls).toEqual(['drag 60', 'settle']);
  });

  it('не мешает вертикальной прокрутке', () => {
    const { view, calls } = recordingView();
    const gesture = new SwipeBackGesture(view);
    gesture.begin(at(0, 0, 0));
    expect(gesture.move(at(3, 30, 10))).toBe(false);
    expect(gesture.move(at(200, 30, 20))).toBe(false);
    gesture.end();
    expect(calls).toEqual([]);
  });

  it('при отмене касания возвращает страницу', () => {
    const { view, calls } = recordingView();
    const gesture = new SwipeBackGesture(view);
    gesture.begin(at(0, 0, 0));
    gesture.move(at(50, 0, 100));
    gesture.cancel();
    expect(calls).toEqual(['drag 50', 'settle']);
  });

  it('не тянет страницу левее исходного места', () => {
    const { view, calls } = recordingView();
    const gesture = new SwipeBackGesture(view);
    gesture.begin(at(100, 0, 0));
    gesture.move(at(130, 0, 100));
    gesture.move(at(60, 0, 200));
    expect(calls).toEqual(['drag 30', 'drag 0']);
  });

  it('после закрытия больше не реагирует', () => {
    const { view, calls } = recordingView();
    const gesture = new SwipeBackGesture(view);
    gesture.begin(at(0, 0, 0));
    gesture.move(at(300, 0, 10));
    gesture.end();
    gesture.begin(at(0, 0, 100));
    expect(gesture.move(at(50, 0, 110))).toBe(false);
    expect(calls).toEqual(['drag 300', 'dismiss']);
  });
});
