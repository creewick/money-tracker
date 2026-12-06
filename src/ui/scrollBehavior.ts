import { prefersLessMotion } from './prefersLessMotion';

export function scrollBehavior(): ScrollBehavior {
  return prefersLessMotion() ? 'auto' : 'smooth';
}
