import type { Candidate } from './Candidate';
import { candidateOf } from './candidateOf';
import { factsOf } from './factsOf';
import type { OverviewInput } from './OverviewInput';
import { SITUATIONS } from './SITUATIONS';

export function overviewCandidates(input: OverviewInput): Candidate[] {
  const facts = factsOf(input);
  return SITUATIONS.flatMap((situation) => candidateOf(situation, facts) ?? []);
}
