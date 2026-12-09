import { TRENDS } from './TRENDS';

export function merchantSubject(merchantKey: string): string {
  return `${TRENDS.merchantPrefix}${merchantKey}`;
}
