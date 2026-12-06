import { describe, expect, it } from 'vitest';
import { GAUGE_MOTION, GAUGE_MOTION_END } from './GAUGE_MOTION';
import { crossingSeconds } from './crossingSeconds';
import { forecastRevealDelay } from './forecastRevealDelay';
import { gaugeStyle } from './gaugeStyle';
import { passedAngle } from './passedAngle';

const run = { from: -135, to: 60 };

describe('passedAngle', () => {
  it('tells when a move crosses the mark', () => {
    expect(passedAngle(10, 30, 20)).toBe(true);
    expect(passedAngle(10, 15, 20)).toBe(false);
  });
});

describe('crossingSeconds', () => {
  it('finds when the mark goes over a place on its way', () => {
    const at = crossingSeconds(run, 20);
    expect(at).toBeGreaterThan(0);
    expect(at).toBeLessThan(GAUGE_MOTION_END);
  });

  it('finds nothing for a place the mark never reaches', () => {
    expect(crossingSeconds(run, -170)).toBeNull();
  });
});

describe('forecastRevealDelay', () => {
  const { forecastPause } = GAUGE_MOTION;

  it('shows the forecast a moment after the mark has gone over its place', () => {
    expect(forecastRevealDelay(run, 20)).toBe((crossingSeconds(run, 20) ?? 0) + forecastPause);
  });

  it('shows it after the run when it ends short of its place', () => {
    expect(forecastRevealDelay(run, 130)).toBe(GAUGE_MOTION_END + forecastPause);
  });

  it('shows it after the pause alone when nothing moves', () => {
    expect(forecastRevealDelay({ from: 60, to: 60 }, 20)).toBe(forecastPause);
  });
});

describe('gaugeStyle', () => {
  it('hands the run to the stylesheet with the overshoot peak between', () => {
    const style = gaugeStyle(run);
    expect(style['--angle-from']).toBe(-135);
    expect(style['--angle-to']).toBe(60);
    expect(Number(style['--angle-peak'])).toBeGreaterThan(60);
  });
});
