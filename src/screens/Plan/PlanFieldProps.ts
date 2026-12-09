import type { InfoHandler } from '../../ui/Form/InfoHandler';
import type { PlanSectionProps } from './PlanSectionProps';

export type PlanFieldProps = PlanSectionProps & { onInfo: InfoHandler };
