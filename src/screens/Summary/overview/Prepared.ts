import type { Candidate } from '../../../domain/overview/Candidate';

export type Prepared = { candidates: Candidate[]; today: string; stamp: string };
