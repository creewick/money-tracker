import { describe, expect, it } from 'vitest';
import { welcomeOverview } from './welcomeOverview';

describe('welcomeOverview', () => {
  it('greets by name', () => {
    expect(welcomeOverview('Тест').title).toBe('Привет, Тест');
  });

  it('greets without a name when there is none', () => {
    expect(welcomeOverview('  ').title).toBe('Привет');
  });
});
