import { prefersLessMotion } from '../ui/prefersLessMotion';
import { gaugeStartAngle } from './gaugeStartAngle';

export function gaugeInitialAngle(target: number): number {
  return prefersLessMotion() ? target : gaugeStartAngle(target);
}
