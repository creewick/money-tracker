import type { ComponentType } from 'react';
import type { Plan } from '../../domain/plans/Plan';
import type { PlanFieldProps } from './PlanFieldProps';

export type PlanOption = {
  Field: ComponentType<PlanFieldProps>;
  title: string;
  hint: (plan: Plan) => string;
};
