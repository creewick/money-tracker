import { useEffect, useState } from 'react';
import { ResizeGesture } from './ResizeGesture';
import type { ResizeTarget } from './ResizeTarget';

export function useResizeGesture(target: ResizeTarget): ResizeGesture {
  const [gesture] = useState(() => new ResizeGesture());
  useEffect(() => {
    gesture.configure(target);
  });
  return gesture;
}
