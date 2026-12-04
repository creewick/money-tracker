import type { Plan } from '../../domain/plans/Plan';

export type PlanSectionProps = { plan: Plan; update: (patch: Partial<Plan>) => void };
