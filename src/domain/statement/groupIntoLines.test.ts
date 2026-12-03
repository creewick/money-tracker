import { describe, expect, it } from 'vitest';
import { groupIntoLines } from './groupIntoLines';

describe('groupIntoLines', () => {
  it('joins items on the same line in reading order and splits pages', () => {
    const lines = groupIntoLines([
      { page: 1, x: 200, y: 100, text: 'мир' },
      { page: 1, x: 10, y: 101.5, text: 'привет' },
      { page: 1, x: 10, y: 80, text: 'ниже' },
      { page: 2, x: 10, y: 100, text: 'вторая' },
      { page: 1, x: 50, y: 60, text: '   ' },
    ]);
    expect(lines.map((line) => line.text)).toEqual(['привет мир', 'ниже', 'вторая']);
  });
});
