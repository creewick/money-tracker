import { changeVerdict } from './changeVerdict';
import { compareWithUsual } from './compareWithUsual';
import { firstLookVerdict } from './firstLookVerdict';
import { fitPhrase } from './fitPhrase';
import type { SpendingInput } from './SpendingInput';

export function categoryVerdict(input: SpendingInput): string {
  const changes = compareWithUsual(input);
  const phrase =
    changes === null ? firstLookVerdict(input) : changeVerdict(changes, input.categories);
  return fitPhrase(phrase);
}
