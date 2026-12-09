import { TRENDS } from './TRENDS';

export function merchantKeyOfSubject(subject: string): string | null {
  return subject.startsWith(TRENDS.merchantPrefix)
    ? subject.slice(TRENDS.merchantPrefix.length)
    : null;
}
