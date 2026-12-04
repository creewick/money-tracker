import { useNavigation } from '../../app/useNavigation';
import type { Plan } from '../../domain/plans/Plan';
import type { OperationRecord } from '../../domain/search/OperationRecord';
import { addPlanFromOperation } from './addPlanFromOperation';

export function useOpenOperationPlan(record: OperationRecord, plan: Plan | null): () => void {
  const { open } = useNavigation();
  return () => {
    open({ name: 'plan', planId: plan?.id ?? addPlanFromOperation(record) });
  };
}
