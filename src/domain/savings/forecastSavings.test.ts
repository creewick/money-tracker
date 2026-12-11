import { describe, expect, it } from 'vitest';
import { forecastSavings } from './forecastSavings';

describe('forecastSavings', () => {
  it('продолжает линию по среднему приросту последних месяцев', () => {
    expect(forecastSavings([100, 200, 300, 400], 2)).toEqual([500, 600]);
  });

  it('учитывает только последние три шага', () => {
    expect(forecastSavings([0, 1000, 1100, 1200, 1300], 1)).toEqual([1400]);
  });

  it('без прироста держит последнее значение', () => {
    expect(forecastSavings([null, 500], 2)).toEqual([500, 500]);
  });

  it('без истории прогноза нет', () => {
    expect(forecastSavings([null, null], 2)).toEqual([]);
  });
});
