import { GAUGE_MOTION } from './GAUGE_MOTION';

type OnFrame = (seconds: number) => void;
type Schedule = (tick: FrameRequestCallback) => void;
type Run = { start: number; duration: number; onFrame: OnFrame };

export function playFrames(duration: number, onFrame: OnFrame): () => void {
  let id = 0;
  const schedule: Schedule = (tick) => {
    id = requestAnimationFrame(tick);
  };
  schedule(createTick({ start: performance.now(), duration, onFrame }, schedule));
  return () => {
    cancelAnimationFrame(id);
  };
}

function createTick(run: Run, schedule: Schedule): FrameRequestCallback {
  const tick: FrameRequestCallback = (now) => {
    const seconds = (now - run.start) / GAUGE_MOTION.millisecondsPerSecond;
    run.onFrame(seconds);
    if (seconds < run.duration) schedule(tick);
  };
  return tick;
}
