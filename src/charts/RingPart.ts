import type { RuleKind } from '../domain/rule/RuleKind';
import type { ShapePath } from './ShapePath';

export type RingPart = { kind: RuleKind; order: number; pale: ShapePath; solid: ShapePath | null };
