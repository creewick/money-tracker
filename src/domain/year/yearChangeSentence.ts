import { deviationWords } from '../overview/deviationWords';
import { MORE_LESS } from '../overview/MORE_LESS';

export function yearChangeSentence(subject: string, change: number, previousYear: string): string {
  if (change === 0) return `${subject} без изменений, как в ${previousYear} году.`;
  return `${subject} ${deviationWords(change, MORE_LESS)}, чем в ${previousYear} году.`;
}
