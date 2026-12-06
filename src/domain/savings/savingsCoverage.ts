import type { CoverageInMonths } from './CoverageInMonths';
import type { MonthlyOutlay } from './MonthlyOutlay';
import { monthsCovered } from './monthsCovered';

export function savingsCoverage(saved: number, outlay: MonthlyOutlay | null): CoverageInMonths {
  if (outlay === null) return { all: null, needs: null };
  return {
    all: monthsCovered(saved, outlay.all),
    needs: monthsCovered(saved, outlay.needs),
  };
}
