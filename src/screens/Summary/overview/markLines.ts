import { lineNumbers } from './lineNumbers';

export function markLines(words: readonly HTMLElement[]): void {
  const lines = lineNumbers(words.map((word) => word.offsetTop));
  words.forEach((word, index) => {
    word.style.setProperty('--line', String(lines[index]));
  });
}
