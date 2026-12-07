import { describe, expect, it } from 'vitest';
import { chooseOverview } from './chooseOverview';
import { candidate } from './overview.testing';

const first = { memory: null, today: '2026-11-20', stamp: 'a' };
const both = [candidate('big', 60), candidate('small', 40)];
const memory = chooseOverview(both, first)?.memory ?? null;

describe('chooseOverview', () => {
  it('takes the heaviest situation', () => {
    expect(memory?.id).toBe('big');
  });

  it('keeps it for the same day and statements', () => {
    expect(chooseOverview(both, { ...first, memory })?.memory).toBe(memory);
  });

  it('changes on a new day and on a new statement', () => {
    const nextDay = { ...first, memory, today: '2026-11-21' };
    expect(chooseOverview(both, nextDay)?.memory.id).toBe('small');
    expect(chooseOverview(both, { ...first, memory, stamp: 'b' })?.memory.id).toBe('small');
  });

  it('keeps an urgent situation and rotates its wording', () => {
    const urgent = [candidate('alarm', 95), candidate('small', 40)];
    const before = chooseOverview(urgent, first)?.memory ?? null;
    const after = chooseOverview(urgent, { ...first, memory: before, today: '2026-11-21' });
    expect(after?.text.title).toBe('alarm 2');
  });

  it('has nothing to say without candidates', () => {
    expect(chooseOverview([], first)).toBeNull();
  });
});
