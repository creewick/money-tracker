import { describe, expect, it } from 'vitest';
import { isSwipeBlocked } from './isSwipeBlocked';

function surfaceWith(html: string): HTMLElement {
  const surface = document.createElement('div');
  surface.innerHTML = html;
  return surface;
}

function find(surface: HTMLElement, selector: string): Element | null {
  return surface.querySelector(selector);
}

describe('isSwipeBlocked', () => {
  it('разрешает свайп по обычному содержимому', () => {
    const surface = surfaceWith('<div><span class="hit">TEST</span></div>');
    expect(isSwipeBlocked(find(surface, '.hit'), surface)).toBe(false);
  });

  it('не мешает полям ввода', () => {
    const surface = surfaceWith('<label><input class="hit" /></label>');
    expect(isSwipeBlocked(find(surface, '.hit'), surface)).toBe(true);
  });

  it('отдаёт жест горизонтальной прокрутке, которой есть куда листать назад', () => {
    const surface = surfaceWith('<div class="scroller"><span class="hit">TEST</span></div>');
    const scroller = find(surface, '.scroller');
    if (scroller !== null) scroller.scrollLeft = 120;
    expect(isSwipeBlocked(find(surface, '.hit'), surface)).toBe(true);
  });

  it('разрешает свайп, когда прокрутка в начале', () => {
    const surface = surfaceWith('<div class="scroller"><span class="hit">TEST</span></div>');
    expect(isSwipeBlocked(find(surface, '.hit'), surface)).toBe(false);
  });

  it('ничего не блокирует без элемента', () => {
    expect(isSwipeBlocked(null, surfaceWith(''))).toBe(false);
  });
});
