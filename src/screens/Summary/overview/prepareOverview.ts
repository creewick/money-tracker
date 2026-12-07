import type { Candidate } from '../../../domain/overview/Candidate';
import { overviewCandidates } from '../../../domain/overview/overviewCandidates';
import type { OverviewInput } from '../../../domain/overview/OverviewInput';
import { statementStamp } from '../../../domain/overview/statementStamp';

type Prepared = { candidates: Candidate[]; today: string; stamp: string };

export function prepareOverview(input: OverviewInput | null): Prepared {
  if (input === null) return { candidates: [], today: '', stamp: '' };
  const stamp = statementStamp(input.ledger);
  return { candidates: overviewCandidates(input), today: input.today, stamp };
}
