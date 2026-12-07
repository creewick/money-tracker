import { overviewCandidates } from '../../../domain/overview/overviewCandidates';
import type { OverviewInput } from '../../../domain/overview/OverviewInput';
import { statementStamp } from '../../../domain/overview/statementStamp';
import type { Prepared } from './Prepared';

export function prepareOverview(input: OverviewInput): Prepared {
  const stamp = statementStamp(input.ledger);
  return { candidates: overviewCandidates(input), today: input.today, stamp };
}
