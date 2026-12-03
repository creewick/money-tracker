import { flowKeyframes } from './flowKeyframes';
import type { IndicatorBox } from './IndicatorBox';

const FLOW = { duration: 460, easing: 'cubic-bezier(0.3, 0.7, 0.3, 1)' } as const;

type Element = HTMLElement | null;

export function moveIndicator(bar: Element, indicator: Element, animate: boolean): void {
  const tab = currentTab(bar);
  if (tab === null || indicator === null) return;
  const to = { left: tab.offsetLeft, width: tab.offsetWidth };
  const from = placedBox(indicator) ?? to;
  place(indicator, to);
  if (animate && shouldFlow(from, to)) flow(indicator, from, to);
}

function currentTab(bar: Element): HTMLElement | null {
  return bar?.querySelector<HTMLElement>('[aria-current="page"]') ?? null;
}

function placedBox(indicator: HTMLElement): IndicatorBox | null {
  if (indicator.style.left === '') return null;
  return {
    left: Number.parseFloat(indicator.style.left),
    width: Number.parseFloat(indicator.style.width),
  };
}

function place(indicator: HTMLElement, box: IndicatorBox): void {
  indicator.style.setProperty('left', `${String(box.left)}px`);
  indicator.style.setProperty('width', `${String(box.width)}px`);
}

function shouldFlow(from: IndicatorBox, to: IndicatorBox): boolean {
  return from.left !== to.left && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function flow(indicator: HTMLElement, from: IndicatorBox, to: IndicatorBox): void {
  indicator.getAnimations().forEach((animation) => {
    animation.cancel();
  });
  indicator.animate(flowKeyframes(from, to), FLOW);
}
